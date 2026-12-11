from langchain_core.tools import StructuredTool
from typing import Dict, Any, Literal
from pydantic import BaseModel, Field
import json
import copy
import random
import string

class GetResumeSectionInput(BaseModel):
    """Input schema for getting a resume section"""
    section: Literal["personalInfo", "summary", "experience", "education", "projects", "skills", "certifications"] = Field(
        description="The section name to retrieve"
    )

class UpdateResumeSectionInput(BaseModel):
    """Input schema for updating a resume section"""
    section: Literal["personalInfo", "summary", "experience", "education", "projects", "skills", "certifications"] = Field(
        description="The section name to update"
    )
    content: Dict[str, Any] = Field(
        description="The new content for the section"
    )

class AddResumeSectionInput(BaseModel):
    """Input schema for adding a new section to the resume"""
    section: Literal["experience", "education", "projects", "skills", "certifications"] = Field(
        description="The type of section to add to the resume"
    )

def _get_resume_section_impl(section: str) -> str:
    return f"get_resume_section:{section}"

def _update_resume_section_impl(section: str, content: Dict[str, Any]) -> str:
    return f"update_resume_section:{section}"

def _add_resume_section_impl(section: str) -> str:
    return f"add_resume_section:{section}"

get_resume_section = StructuredTool.from_function(
    func=_get_resume_section_impl,
    name="get_resume_section",
    description="Read the current content of any resume section. Returns 'Section not found' if the section doesn't exist yet.",
    args_schema=GetResumeSectionInput
)

update_resume_section = StructuredTool.from_function(
    func=_update_resume_section_impl,
    name="update_resume_section",
    description="Update an existing resume section with new content. The section must already exist in the resume.",
    args_schema=UpdateResumeSectionInput
)

add_resume_section = StructuredTool.from_function(
    func=_add_resume_section_impl,
    name="add_resume_section",
    description="Add a new section to the resume (experience, education, projects, skills, or certifications). Use this when get_resume_section returns 'Section not found'. After adding, you can use update_resume_section to add content.",
    args_schema=AddResumeSectionInput
)

def generate_uuid():
    """Generate UUID in format: uuid-{8 random alphanumeric chars}"""
    random_id = ''.join(random.choices(string.ascii_lowercase + string.digits, k=8))
    return f"uuid-{random_id}"

def add_uuids_to_content(content):
    """Recursively add UUIDs to all objects in content that need them"""
    if isinstance(content, list):
        for item in content:
            if isinstance(item, dict):
                if 'id' not in item:
                    item['id'] = generate_uuid()
                for key, value in item.items():
                    if isinstance(value, list):
                        add_uuids_to_content(value)
    elif isinstance(content, dict):
        for key, value in content.items():
            if isinstance(value, list):
                add_uuids_to_content(value)
    return content

# Section templates matching frontend
SECTION_TEMPLATES = {
    "experience": {
        "type": "experience",
        "name": "Experience",
        "settings": {
            "sectionTitle": "Work Experience",
            "showSectionTitle": True,
            "titleFirst": True,
            "groupPromotions": False,
            "spacing": {"entrySpacing": "16px", "lineHeight": "1.5"}
        },
        "content": []
    },
    "education": {
        "type": "education",
        "name": "Education",
        "settings": {
            "sectionTitle": "Education",
            "showSectionTitle": True,
            "degreeFirst": True,
            "spacing": {"entrySpacing": "12px", "lineHeight": "1.5"}
        },
        "content": []
    },
    "skills": {
        "type": "skills",
        "name": "Skills",
        "settings": {
            "sectionTitle": "Skills",
            "showSectionTitle": True,
            "displayStyle": "grid",
            "gridColumns": "2",
            "compactStyle": "bullet",
            "levelStyle": "bar",
            "spacing": {"entrySpacing": "8px", "lineHeight": "1.5", "marginLR": "0px", "marginTB": "0px"},
            "colors": {"colorType": "Basic", "accent": "#3b82f6", "applyAccent": []},
            "heading": {"style": "BottomLine", "capitalization": "Uppercase", "size": "M", "icon": "None"}
        },
        "content": []
    },
    "certifications": {
        "type": "certifications",
        "name": "Certificates",
        "settings": {
            "sectionTitle": "Certificates",
            "showSectionTitle": True,
            "layout": "Grid",
            "gridStyle": "Grid-1",
            "spacing": {"lineHeight": "1.5", "marginLR": "0px", "marginTB": "0px", "entrySpacing": "10px"},
            "colors": {"colorType": "Basic", "accent": "#3b82f6", "applyAccent": ["Dots/Bars/Bubbles"]},
            "heading": {"style": "DoubleLine", "capitalization": "Capitalize", "size": "M", "icon": "Filled"}
        },
        "content": []
    },
    "projects": {
        "type": "projects",
        "name": "Projects",
        "settings": {
            "sectionTitle": "Projects",
            "showSectionTitle": True,
            "layout": "Grid",
            "gridStyle": "Grid-1",
            "spacing": {"lineHeight": "1.5", "marginLR": "0px", "marginTB": "20px", "entrySpacing": "24px"},
            "colors": {"colorType": "Basic", "accent": "#3b82f6", "applyAccent": []},
            "heading": {"style": "DoubleLine", "capitalization": "Capitalize", "size": "M", "icon": "Filled"}
        },
        "content": []
    }
}

print(f"🔧 SECTION_TEMPLATES loaded with keys: {list(SECTION_TEMPLATES.keys())}")

def create_tool_executor():
    class StatefulTools:
        def __init__(self, state):
            self.state = state
        
        def get_resume_section(self, section):
            """Read a resume section and return its content"""
            print(f"\n🔍 GET: {section}")
            resume_data = self.state.get("resume_data", {})
            sections = resume_data.get("content", [])
            
            if isinstance(sections, list):
                for s in sections:
                    if s.get("type") == section:
                        content = s.get("content", {})
                        
                        if isinstance(content, list):
                            print(f"   ✅ Found array with {len(content)} items")
                        elif isinstance(content, dict):
                            if 'text' in content:
                                text_preview = content.get('text', '')[:80]
                                print(f"   ✅ Found text: {text_preview}...")
                            else:
                                print(f"   ✅ Found object with keys: {list(content.keys())}")
                        
                        return json.dumps(content, indent=2)
                
                print(f"   ❌ Section '{section}' not found")
                return f"Section '{section}' not found in resume"
            
            return json.dumps(sections.get(section, {}))
        
        def add_resume_section(self, section):
            """Add a new section to the resume"""
            print(f"\n➕ ADD SECTION called")
            print(f"   Parameter type: {type(section)}")
            print(f"   Parameter value: '{section}'")
            print(f"   Parameter repr: {repr(section)}")
            print(f"   Available templates: {list(SECTION_TEMPLATES.keys())}")
            print(f"   'skills' in templates? {'skills' in SECTION_TEMPLATES}")
            print(f"   Match test: section == 'skills' ? {section == 'skills'}")
            
            try:
                resume_data = copy.deepcopy(self.state.get("resume_data", {}))
                sections = resume_data.get("content", [])
                
                if not isinstance(sections, list):
                    print(f"   ❌ Invalid resume structure")
                    return "Error: Invalid resume structure"
                
                # Check if section already exists
                for s in sections:
                    if s.get("type") == section:
                        print(f"   ℹ️ Section already exists")
                        return f"Section '{section}' already exists in resume"
                
                # Get template for this section
                if section not in SECTION_TEMPLATES:
                    print(f"   ❌ Section NOT in templates")
                    print(f"   Checking each key:")
                    for key in SECTION_TEMPLATES.keys():
                        print(f"      '{key}' == '{section}' ? {key == section}")
                    return f"Error: Section type '{section}' not found. Available: {list(SECTION_TEMPLATES.keys())}"
                
                print(f"   ✅ Found template for '{section}'")
                
                # Create new section from template
                new_section = copy.deepcopy(SECTION_TEMPLATES[section])
                new_section["id"] = generate_uuid()
                
                # Add to resume
                sections.append(new_section)
                resume_data["content"] = sections
                self.state["resume_data"] = resume_data
                
                print(f"   ✅ Section added successfully!")
                print(f"   Resume now has {len(sections)} sections")
                return f"✓ Successfully added {section} section to resume"
                
            except Exception as e:
                print(f"   ❌ Exception: {str(e)}")
                import traceback
                traceback.print_exc()
                return f"Error: {str(e)}"
        
        def update_resume_section(self, section, content):
            """Update a resume section with new content"""
            print(f"\n✏️ UPDATE: {section}")
            
            try:
                if isinstance(content, str):
                    content = json.loads(content)
                
                if isinstance(content, list):
                    print(f"   Updating with array of {len(content)} items")
                elif isinstance(content, dict):
                    if 'text' in content:
                        print(f"   Updating text: {content.get('text', '')[:80]}...")
                    else:
                        print(f"   Updating object")
                
                content = add_uuids_to_content(content)
                
                resume_data = copy.deepcopy(self.state.get("resume_data", {}))
                sections = resume_data.get("content", [])
                
                if not isinstance(sections, list):
                    print(f"   ❌ Invalid resume structure")
                    return "Error: Invalid resume structure"
                
                updated = False
                for i, s in enumerate(sections):
                    if s.get("type") == section:
                        sections[i]["content"] = content
                        updated = True
                        print(f"   ✅ Section updated at index {i}")
                        break
                
                if not updated:
                    print(f"   ❌ Section not found")
                    return f"Error: Section '{section}' not found. Use add_resume_section to create it first."
                
                resume_data["content"] = sections
                self.state["resume_data"] = resume_data
                
                print(f"   ✅ State updated successfully")
                return f"✓ Successfully updated {section} section"
                
            except json.JSONDecodeError as e:
                print(f"   ❌ JSON error: {str(e)}")
                return f"Error: Invalid JSON - {str(e)}"
            except Exception as e:
                print(f"   ❌ Error: {str(e)}")
                import traceback
                traceback.print_exc()
                return f"Error: {str(e)}"

    def tool_invoker(state, tool_call):
        """Invoke tools with state management"""
        tools = StatefulTools(state)
        tool_map = {
            "get_resume_section": tools.get_resume_section,
            "update_resume_section": tools.update_resume_section,
            "add_resume_section": tools.add_resume_section,
        }
        
        tool_name = tool_call.get('name') or getattr(tool_call, 'name', None)
        tool_args = tool_call.get('args', {}) or getattr(tool_call, 'args', {})
        
        print(f"\n🔧 TOOL_INVOKER: {tool_name}")
        print(f"   Args: {tool_args}")
        
        if tool_name in tool_map:
            try:
                result = tool_map[tool_name](**tool_args)
                return result
            except Exception as e:
                print(f"   ❌ Tool execution error: {str(e)}")
                import traceback
                traceback.print_exc()
                return f"Error executing {tool_name}: {str(e)}"
        
        return f"Error: Tool '{tool_name}' not found"

    llm_tools = [get_resume_section, add_resume_section, update_resume_section]
    return llm_tools, tool_invoker

import{j as e,r as h}from"./iframe-C0FoCR23.js";import{B as n}from"./button-CpRHoWvN.js";import{I as b}from"./input-OXizZoBD.js";import{T as f}from"./textarea-BU0fbaqm.js";import{S as j,F as A}from"./Text-BPuH0Bur.js";import{C as R,a as P,b as p,c as w,d as S,e as D}from"./index-CHq4pWzO.js";import{C as E}from"./chef-hat-CU1jcsfj.js";import{L as y}from"./layers-QJSpO8YT.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-qEagNQNu.js";import"./useRender-CHekLByJ.js";import"./useRenderElement-LdMBvxG8.js";import"./Indicator-BXLSYbXG.js";import"./cn-a2cGjBH1.js";import"./Button-CB3pVdVx.js";import"./useButton-B8ldOkwA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-9Cz8U2Jd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B7E07ZtJ.js";import"./createLucideIcon-BP6UKf71.js";import"./field-presentation-DU98w2y4.js";/* empty css                    */import"./useTranslation-C0DSir4d.js";import"./stepper-UhiIq3d6.js";import"./indicator-BrdNjjeE.js";import"./cn-M6QGW1UD.js";import"./text-BmgRrjbg.js";import"./chevron-right-BJblbOul.js";import"./icon-COkEdrfh.js";import"./circle-alert-ONcJ8Rcy.js";import"./check-C6awMkdt.js";import"./chevron-down-C7kpSwJp.js";const{expect:s,userEvent:a,within:v}=__STORYBOOK_MODULE_TEST__;function B({workspace:o=!1}){const[t,i]=h.useState("details"),[r,c]=h.useState("single"),[l,C]=h.useState("");return e.jsx(R,{title:"Create a new recipe",icon:E,width:o?"workspace":"form",activeStep:t,onStepChange:i,steps:[{id:"details",title:"Recipe details",description:"Name and recipe type"},{id:"specs",title:"Recipe specs",description:"Targets and requirements",disabled:!l},{id:"build",title:"Formula & Process",description:"Ingredients and processing",disabled:!l}],actions:e.jsxs(e.Fragment,{children:[e.jsx(n,{variant:"ghost",onClick:()=>{i("details"),C("")},children:"Cancel"}),e.jsx(n,{disabled:!l,onClick:()=>i(t==="details"?"specs":"build"),children:"Continue"})]}),children:o?e.jsx(P,{navigation:e.jsxs(j,{children:[e.jsx(n,{variant:"ghost",children:"Overview"}),e.jsx(n,{variant:"ghost",children:"Dough"}),e.jsx(n,{variant:"ghost",children:"Filling"}),e.jsx(n,{variant:"ghost",children:"Assembly"})]}),children:e.jsx(p,{title:"Dough",icon:E,children:e.jsx(b,{label:"Component name",defaultValue:"Dough"})})}):t==="details"?e.jsxs(j,{children:[e.jsxs(A,{wrap:!0,children:[e.jsx(w,{value:"single",selected:r==="single",onSelect:c,title:"Single recipe",description:"One formula and its processing steps."}),e.jsx(w,{value:"multi",selected:r==="multi",onSelect:c,title:"Multicomponent recipe",description:"Combine recipes and define their assembly."})]}),e.jsx(p,{title:"Recipe details",icon:y,children:e.jsxs(j,{children:[e.jsx(b,{label:"Name",value:l,onChange:I=>C(I.target.value)}),e.jsx(f,{label:"Description"})]})})]}):e.jsx(p,{title:t==="specs"?"Recipe specs":"Formula & Process",children:e.jsx("p",{children:"The application supplies its specification or formula editor here."})})})}const xe={title:"Patterns/Creation Page",component:R,args:{title:"Create a new recipe",children:null},parameters:{layout:"fullscreen",docs:{description:{component:"Shared creation shell with one action header, numbered step navigation, a constrained form, and an optional component workspace. Callers own data, validation and saving; nested controls keep their own tokens."}}},render:()=>e.jsx(B,{})},m={play:async({canvasElement:o})=>{const t=v(o),i=v(t.getByRole("navigation",{name:"Creation steps"})),r=i.getByRole("button",{name:"Recipe specs"});s(r).toBeDisabled(),s(t.getByRole("button",{name:"Continue"})).toBeDisabled(),await a.type(t.getByRole("textbox",{name:"Name"}),"Example recipe"),await a.click(t.getByRole("button",{name:/^Multicomponent recipe/})),await a.click(t.getByRole("button",{name:"Continue"})),s(t.getByRole("heading",{name:"Recipe specs"})).toBeVisible(),s(r).toHaveAttribute("aria-current","step");const c=i.getByRole("button",{name:"Recipe details"});s(c).toHaveAccessibleDescription(/completed/i),await a.click(c),s(t.getByRole("textbox",{name:"Name"})).toHaveValue("Example recipe")}},d={render:()=>e.jsx(B,{workspace:!0})},u={render:()=>e.jsx(B,{})};function k(){const[o,t]=h.useState(!0);return e.jsxs(R,{title:"New project",icon:y,iconAppearance:"filled",actions:e.jsx(n,{children:"Create"}),children:[e.jsx(p,{title:"Project details",icon:y,appearance:"setup",iconTone:"info",contentAlign:"title",children:e.jsx(b,{label:"Name"})}),e.jsxs(p,{title:"Project setup",icon:y,appearance:"setup",iconTone:"purple",children:[e.jsx(S,{title:"AI instructions",description:"Standing guidance for this project.",open:o,onOpenChange:t,children:e.jsx(f,{label:"Instruction"})}),e.jsx(S,{title:"Project target specs",description:"Starting targets for new recipes.",open:!0,onOpenChange:()=>{},children:e.jsx(D,{description:"No specifications selected.",actions:e.jsxs(e.Fragment,{children:[e.jsx(n,{variant:"outline",children:"Create new"}),e.jsx(n,{children:"Copy existing"})]})})})]})]})}const x={render:()=>e.jsx(k,{}),play:async({canvasElement:o})=>{const t=v(o);await a.type(t.getByRole("textbox",{name:"Instruction"}),"Use approved ingredients"),await a.click(t.getByRole("button",{name:"AI instructions"})),s(t.queryByRole("textbox",{name:"Instruction"})).not.toBeInTheDocument(),await a.click(t.getByRole("button",{name:"AI instructions"})),s(t.getByRole("textbox",{name:"Instruction"})).toHaveValue("Use approved ingredients")}},g={render:()=>e.jsx(k,{})};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const steps = within(c.getByRole("navigation", {
      name: "Creation steps"
    }));
    const specs = steps.getByRole("button", {
      name: "Recipe specs"
    });
    expect(specs).toBeDisabled();
    expect(c.getByRole("button", {
      name: "Continue"
    })).toBeDisabled();
    await userEvent.type(c.getByRole("textbox", {
      name: "Name"
    }), "Example recipe");
    await userEvent.click(c.getByRole("button", {
      name: /^Multicomponent recipe/
    }));
    await userEvent.click(c.getByRole("button", {
      name: "Continue"
    }));
    expect(c.getByRole("heading", {
      name: "Recipe specs"
    })).toBeVisible();
    expect(specs).toHaveAttribute("aria-current", "step");
    const details = steps.getByRole("button", {
      name: "Recipe details"
    });
    expect(details).toHaveAccessibleDescription(/completed/i);
    await userEvent.click(details);
    expect(c.getByRole("textbox", {
      name: "Name"
    })).toHaveValue("Example recipe");
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <Example workspace />
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <Example />
}`,...u.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <SetupExample />,
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.type(c.getByRole("textbox", {
      name: "Instruction"
    }), "Use approved ingredients");
    await userEvent.click(c.getByRole("button", {
      name: "AI instructions"
    }));
    expect(c.queryByRole("textbox", {
      name: "Instruction"
    })).not.toBeInTheDocument();
    await userEvent.click(c.getByRole("button", {
      name: "AI instructions"
    }));
    expect(c.getByRole("textbox", {
      name: "Instruction"
    })).toHaveValue("Use approved ingredients");
  }
}`,...x.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <SetupExample />
}`,...g.parameters?.docs?.source}}};const ge=["Playground","ComponentWorkspace","FormAnatomy","ProjectSetup","ProjectSetupAnatomy"];export{d as ComponentWorkspace,u as FormAnatomy,m as Playground,x as ProjectSetup,g as ProjectSetupAnatomy,ge as __namedExportsOrder,xe as default};

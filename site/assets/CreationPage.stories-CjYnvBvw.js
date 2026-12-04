import{j as e,r as d}from"./iframe-Drn7hyHy.js";import{B as n}from"./button-BE1htXVo.js";import{I as j}from"./input-kfxkzFFg.js";import{T as f}from"./textarea-CIZQUgoi.js";import{S as h,F as P}from"./Text-B6OXZVKu.js";import{C as y,a as A,b as r,c as w,d as B,e as T}from"./index-DAyMM-Y_.js";import{C as R}from"./chef-hat-KLXETRou.js";import{L as u}from"./layers-DA5gw26l.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-C2We7RL-.js";import"./useRender-B4gyvpTx.js";import"./useRenderElement-Bg0k3Fo8.js";import"./Indicator-DvZQM9Al.js";import"./cn-a2cGjBH1.js";import"./Button-BMkS5wRI.js";import"./useButton-DlXV7hyX.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BxfORxBT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BqnJySvv.js";import"./createLucideIcon-pBB3pTSO.js";import"./field-presentation-DML2JP5t.js";/* empty css                    */import"./check-B47YBhLt.js";import"./chevron-right-Dik76mNB.js";import"./chevron-down-e6b0yNOH.js";const{expect:x,userEvent:a,within:E}=__STORYBOOK_MODULE_TEST__;function b({workspace:o=!1}){const[t,g]=d.useState("details"),[v,C]=d.useState("single"),[i,S]=d.useState("");return e.jsx(y,{title:"Create a new recipe",icon:R,width:o?"workspace":"form",activeStep:t,onStepChange:g,steps:[{id:"details",title:"Recipe details",description:"Name and recipe type"},{id:"specs",title:"Recipe specs",description:"Targets and requirements",disabled:!i},{id:"build",title:"Formula & Process",description:"Ingredients and processing",disabled:!i}],actions:e.jsxs(e.Fragment,{children:[e.jsx(n,{variant:"ghost",onClick:()=>{g("details"),S("")},children:"Cancel"}),e.jsx(n,{disabled:!i,onClick:()=>g(t==="details"?"specs":"build"),children:"Continue"})]}),children:o?e.jsx(A,{navigation:e.jsxs(h,{children:[e.jsx(n,{variant:"ghost",children:"Overview"}),e.jsx(n,{variant:"ghost",children:"Dough"}),e.jsx(n,{variant:"ghost",children:"Filling"}),e.jsx(n,{variant:"ghost",children:"Assembly"})]}),children:e.jsx(r,{title:"Dough",icon:R,children:e.jsx(j,{label:"Component name",defaultValue:"Dough"})})}):t==="details"?e.jsxs(h,{children:[e.jsxs(P,{wrap:!0,children:[e.jsx(w,{value:"single",selected:v==="single",onSelect:C,title:"Single recipe",description:"One formula and its processing steps."}),e.jsx(w,{value:"multi",selected:v==="multi",onSelect:C,title:"Multicomponent recipe",description:"Combine recipes and define their assembly."})]}),e.jsx(r,{title:"Recipe details",icon:u,children:e.jsxs(h,{children:[e.jsx(j,{label:"Name",value:i,onChange:I=>S(I.target.value)}),e.jsx(f,{label:"Description"})]})})]}):e.jsx(r,{title:t==="specs"?"Recipe specs":"Formula & Process",children:e.jsx("p",{children:"The application supplies its specification or formula editor here."})})})}const se={title:"Patterns/Creation Page",component:y,args:{title:"Create a new recipe",children:null},parameters:{layout:"fullscreen",docs:{description:{component:"Shared creation shell with one action header, numbered step navigation, a constrained form, and an optional component workspace. Callers own data, validation and saving; nested controls keep their own tokens."}}},render:()=>e.jsx(b,{})},s={play:async({canvasElement:o})=>{const t=E(o);x(t.getByRole("button",{name:"Continue"})).toBeDisabled(),await a.type(t.getByRole("textbox",{name:"Name"}),"Example recipe"),await a.click(t.getByRole("button",{name:/^Multicomponent recipe/})),await a.click(t.getByRole("button",{name:"Continue"})),x(t.getByRole("heading",{name:"Recipe specs"})).toBeVisible()}},c={render:()=>e.jsx(b,{workspace:!0})},p={render:()=>e.jsx(b,{})};function k(){const[o,t]=d.useState(!0);return e.jsxs(y,{title:"New project",icon:u,iconAppearance:"filled",actions:e.jsx(n,{children:"Create"}),children:[e.jsx(r,{title:"Project details",icon:u,appearance:"setup",iconTone:"info",contentAlign:"title",children:e.jsx(j,{label:"Name"})}),e.jsxs(r,{title:"Project setup",icon:u,appearance:"setup",iconTone:"purple",children:[e.jsx(B,{title:"AI instructions",description:"Standing guidance for this project.",open:o,onOpenChange:t,children:e.jsx(f,{label:"Instruction"})}),e.jsx(B,{title:"Project target specs",description:"Starting targets for new recipes.",open:!0,onOpenChange:()=>{},children:e.jsx(T,{description:"No specifications selected.",actions:e.jsxs(e.Fragment,{children:[e.jsx(n,{variant:"outline",children:"Create new"}),e.jsx(n,{children:"Copy existing"})]})})})]})]})}const l={render:()=>e.jsx(k,{}),play:async({canvasElement:o})=>{const t=E(o);await a.type(t.getByRole("textbox",{name:"Instruction"}),"Use approved ingredients"),await a.click(t.getByRole("button",{name:"AI instructions"})),x(t.queryByRole("textbox",{name:"Instruction"})).not.toBeInTheDocument(),await a.click(t.getByRole("button",{name:"AI instructions"})),x(t.getByRole("textbox",{name:"Instruction"})).toHaveValue("Use approved ingredients")}},m={render:()=>e.jsx(k,{})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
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
  }
}`,...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <Example workspace />
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Example />
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <SetupExample />
}`,...m.parameters?.docs?.source}}};const ce=["Playground","ComponentWorkspace","FormAnatomy","ProjectSetup","ProjectSetupAnatomy"];export{c as ComponentWorkspace,p as FormAnatomy,s as Playground,l as ProjectSetup,m as ProjectSetupAnatomy,ce as __namedExportsOrder,se as default};

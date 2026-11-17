import{j as e,r as m}from"./iframe-BUYvqojb.js";import{B as n}from"./button-E1P9U0l7.js";import{I as j}from"./input-hpi2s7KK.js";import{T as f}from"./textarea-BfG51GQj.js";import{S as h,F as P}from"./Text-C0MHWR1N.js";import{C as y,a as A,b as o,c as w,d as B,e as T}from"./index-DwnPnqSC.js";import{C as R}from"./chef-hat-C-CriDvV.js";import{L as u}from"./layers-CZD6EF1G.js";import"./preload-helper-PPVm8Dsz.js";import"./Indicator-s8N6TCvb.js";import"./loader-circle-DGnXu8Am.js";import"./chevron-right-Bp52iU-K.js";const{expect:x,userEvent:s,within:E}=__STORYBOOK_MODULE_TEST__;function b({workspace:a=!1}){const[t,g]=m.useState("details"),[v,C]=m.useState("single"),[r,S]=m.useState("");return e.jsx(y,{title:"Create a new recipe",icon:R,width:a?"workspace":"form",activeStep:t,onStepChange:g,steps:[{id:"details",title:"Recipe details",description:"Name and recipe type"},{id:"specs",title:"Recipe specs",description:"Targets and requirements",disabled:!r},{id:"build",title:"Formula & Process",description:"Ingredients and processing",disabled:!r}],actions:e.jsxs(e.Fragment,{children:[e.jsx(n,{variant:"ghost",onClick:()=>{g("details"),S("")},children:"Cancel"}),e.jsx(n,{disabled:!r,onClick:()=>g(t==="details"?"specs":"build"),children:"Continue"})]}),children:a?e.jsx(A,{navigation:e.jsxs(h,{children:[e.jsx(n,{variant:"ghost",children:"Overview"}),e.jsx(n,{variant:"ghost",children:"Dough"}),e.jsx(n,{variant:"ghost",children:"Filling"}),e.jsx(n,{variant:"ghost",children:"Assembly"})]}),children:e.jsx(o,{title:"Dough",icon:R,children:e.jsx(j,{label:"Component name",defaultValue:"Dough"})})}):t==="details"?e.jsxs(h,{children:[e.jsxs(P,{wrap:!0,children:[e.jsx(w,{value:"single",selected:v==="single",onSelect:C,title:"Single recipe",description:"One formula and its processing steps."}),e.jsx(w,{value:"multi",selected:v==="multi",onSelect:C,title:"Multicomponent recipe",description:"Combine recipes and define their assembly."})]}),e.jsx(o,{title:"Recipe details",icon:u,children:e.jsxs(h,{children:[e.jsx(j,{label:"Name",value:r,onChange:I=>S(I.target.value)}),e.jsx(f,{label:"Description"})]})})]}):e.jsx(o,{title:t==="specs"?"Recipe specs":"Formula & Process",children:e.jsx("p",{children:"The application supplies its specification or formula editor here."})})})}const K={title:"Patterns/Creation Page",component:y,args:{title:"Create a new recipe",children:null},parameters:{layout:"fullscreen",docs:{description:{component:"Shared creation shell with one action header, numbered step navigation, a constrained form, and an optional component workspace. Callers own data, validation and saving; nested controls keep their own tokens."}}},render:()=>e.jsx(b,{})},i={play:async({canvasElement:a})=>{const t=E(a);x(t.getByRole("button",{name:"Continue"})).toBeDisabled(),await s.type(t.getByRole("textbox",{name:"Name"}),"Example recipe"),await s.click(t.getByRole("button",{name:/^Multicomponent recipe/})),await s.click(t.getByRole("button",{name:"Continue"})),x(t.getByRole("heading",{name:"Recipe specs"})).toBeVisible()}},c={render:()=>e.jsx(b,{workspace:!0})},l={render:()=>e.jsx(b,{})};function k(){const[a,t]=m.useState(!0);return e.jsxs(y,{title:"New project",icon:u,iconAppearance:"filled",actions:e.jsx(n,{children:"Create"}),children:[e.jsx(o,{title:"Project details",icon:u,appearance:"setup",iconTone:"info",contentAlign:"title",children:e.jsx(j,{label:"Name"})}),e.jsxs(o,{title:"Project setup",icon:u,appearance:"setup",iconTone:"purple",children:[e.jsx(B,{title:"AI instructions",description:"Standing guidance for this project.",open:a,onOpenChange:t,children:e.jsx(f,{label:"Instruction"})}),e.jsx(B,{title:"Project target specs",description:"Starting targets for new recipes.",open:!0,onOpenChange:()=>{},children:e.jsx(T,{description:"No specifications selected.",actions:e.jsxs(e.Fragment,{children:[e.jsx(n,{variant:"outline",children:"Create new"}),e.jsx(n,{children:"Copy existing"})]})})})]})]})}const p={render:()=>e.jsx(k,{}),play:async({canvasElement:a})=>{const t=E(a);await s.type(t.getByRole("textbox",{name:"Instruction"}),"Use approved ingredients"),await s.click(t.getByRole("button",{name:"AI instructions"})),x(t.queryByRole("textbox",{name:"Instruction"})).not.toBeInTheDocument(),await s.click(t.getByRole("button",{name:"AI instructions"})),x(t.getByRole("textbox",{name:"Instruction"})).toHaveValue("Use approved ingredients")}},d={render:()=>e.jsx(k,{})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <Example workspace />
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Example />
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <SetupExample />
}`,...d.parameters?.docs?.source}}};const Y=["Playground","ComponentWorkspace","FormAnatomy","ProjectSetup","ProjectSetupAnatomy"];export{c as ComponentWorkspace,l as FormAnatomy,i as Playground,p as ProjectSetup,d as ProjectSetupAnatomy,Y as __namedExportsOrder,K as default};

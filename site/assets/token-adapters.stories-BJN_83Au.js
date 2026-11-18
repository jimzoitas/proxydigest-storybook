import{r as c,j as e,T as l}from"./iframe-BPqeFqF_.js";import{B as n}from"./button-CY8j4oTw.js";import{I as b}from"./input-jo3goDR4.js";import{D as v,a as h,b as w,c as u}from"./dropdown-menu-dGPn6CNe.js";/* empty css                      */import"./preload-helper-PPVm8Dsz.js";import"./Indicator-D-WhyHdK.js";import"./loader-circle-Di0UvZN9.js";import"./menu-BoQpY8ab.js";import"./Separator-C-DTjUAn.js";import"./stringifyLocale-BMPUsiav.js";import"./chevron-right-Cjk-HvYK.js";import"./circle-eENTCEVT.js";const{expect:d,userEvent:o,within:m}=__STORYBOOK_MODULE_TEST__;function g(){const[a,t]=c.useState("Sample recipe"),[s,p]=c.useState(""),[x,y]=c.useState("No action selected");return e.jsxs("form",{className:"pf-story-stack",onSubmit:r=>{r.preventDefault(),p(a)},children:[e.jsx(l,{variant:"title",children:"One token source, two styling interfaces"}),e.jsx(l,{children:"Authored CSS and generated Tailwind classes use the same owned DTCG tokens. These are the actual shared controls, including their Base UI behavior."}),e.jsxs("div",{className:"pf-story-toolbar",children:[e.jsx(n,{type:"button",size:"medium","data-testid":"css-button",children:"Authored CSS"}),e.jsx(n,{type:"button",size:"medium",className:"rounded-radius-trigger-button-radius-medium","data-testid":"utility-button",children:"Generated utility"}),e.jsx(n,{type:"button",size:"medium",disabled:!0,children:"Disabled control"})]}),e.jsx(b,{label:"Recipe name",controlSize:"medium",value:a,onChange:r=>t(r.target.value),className:"rounded-radius-input-field-radius-medium"}),e.jsxs("div",{className:"pf-story-toolbar",children:[e.jsxs(v,{children:[e.jsx(h,{asChild:!0,children:e.jsx(n,{type:"button",variant:"outline",children:"Recipe actions"})}),e.jsxs(w,{children:[e.jsx(u,{onSelect:()=>y("Duplicate selected"),children:"Duplicate recipe"}),e.jsx(u,{disabled:!0,children:"Unavailable action"})]})]}),e.jsx(n,{type:"submit",children:"Save example"})]}),e.jsx(l,{role:"status",children:s?`Saved: ${s}`:x})]})}const O={title:"Foundations/Token adapters",id:"foundations-token-adapters",component:g,tags:["autodocs"],parameters:{layout:"padded"}},i={play:async({canvasElement:a})=>{const t=m(a),s=m(a.ownerDocument.body);await o.click(t.getByRole("button",{name:"Recipe actions"})),await o.click(await s.findByRole("menuitem",{name:"Duplicate recipe"})),await d(t.getByRole("status")).toHaveTextContent("Duplicate selected"),await d(t.getByRole("button",{name:"Disabled control"})).toBeDisabled(),await o.clear(t.getByRole("textbox",{name:"Recipe name"})),await o.type(t.getByRole("textbox",{name:"Recipe name"}),"Updated example"),await o.click(t.getByRole("button",{name:"Save example"})),await d(t.getByRole("status")).toHaveTextContent("Saved: Updated example")}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", {
      name: "Recipe actions"
    }));
    await userEvent.click(await body.findByRole("menuitem", {
      name: "Duplicate recipe"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Duplicate selected");
    await expect(canvas.getByRole("button", {
      name: "Disabled control"
    })).toBeDisabled();
    await userEvent.clear(canvas.getByRole("textbox", {
      name: "Recipe name"
    }));
    await userEvent.type(canvas.getByRole("textbox", {
      name: "Recipe name"
    }), "Updated example");
    await userEvent.click(canvas.getByRole("button", {
      name: "Save example"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saved: Updated example");
  }
}`,...i.parameters?.docs?.source}}};const M=["SharedControls"];export{i as SharedControls,M as __namedExportsOrder,O as default};

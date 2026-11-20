import{r as l,j as e,T as s}from"./iframe-Dl1lDpzy.js";import{B as n}from"./button-BSELBa7P.js";import{I as y}from"./input-C8Jgleae.js";import{D as h,a as v,b as g,c as p}from"./dropdown-menu-lQucYkwu.js";/* empty css                      */import"./preload-helper-PPVm8Dsz.js";import"./Indicator-B4a0lBmn.js";import"./loader-circle-Nde9cJwr.js";import"./menu-dmM5Em3E.js";import"./Separator-DTHddR52.js";import"./stringifyLocale-BMPUsiav.js";import"./chevron-right-BoGOSJYF.js";import"./circle-CDbQ0yTh.js";const{expect:d,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(){const[a,t]=l.useState("Sample recipe"),[o,u]=l.useState(""),[x,b]=l.useState("No action selected");return e.jsxs("form",{className:"pf-story-stack",onSubmit:c=>{c.preventDefault(),u(a)},children:[e.jsx(s,{variant:"title",children:"Existing token adapter compatibility"}),e.jsx(s,{children:"This historical fixture retains authored CSS and generated group utilities backed by the same owned DTCG tokens. It exercises the actual shared controls and their Base UI behavior."}),e.jsx(s,{children:"New components target native CSS consuming their owned group variables directly. The planned Tailwind 4 semantic-token adapter is a temporary migration bridge. The existing group utilities below remain for compatibility; they are not the template for new components."}),e.jsxs("div",{className:"pf-story-toolbar",children:[e.jsx(n,{type:"button",size:"medium","data-testid":"css-button",children:"Authored CSS"}),e.jsx(n,{type:"button",size:"medium",className:"rounded-radius-trigger-button-radius-medium","data-testid":"utility-button",children:"Existing group utility"}),e.jsx(n,{type:"button",size:"medium",disabled:!0,children:"Disabled control"})]}),e.jsx(y,{label:"Recipe name",controlSize:"medium",value:a,onChange:c=>t(c.target.value),className:"rounded-radius-input-field-radius-medium"}),e.jsxs("div",{className:"pf-story-toolbar",children:[e.jsxs(h,{children:[e.jsx(v,{asChild:!0,children:e.jsx(n,{type:"button",variant:"outline",children:"Recipe actions"})}),e.jsxs(g,{children:[e.jsx(p,{onSelect:()=>b("Duplicate selected"),children:"Duplicate recipe"}),e.jsx(p,{disabled:!0,children:"Unavailable action"})]})]}),e.jsx(n,{type:"submit",children:"Save example"})]}),e.jsx(s,{role:"status",children:o?`Saved: ${o}`:x})]})}const I={title:"Foundations/Token adapters",id:"foundations-token-adapters",component:w,tags:["autodocs"],parameters:{layout:"padded"}},r={play:async({canvasElement:a})=>{const t=m(a),o=m(a.ownerDocument.body);await i.click(t.getByRole("button",{name:"Recipe actions"})),await i.click(await o.findByRole("menuitem",{name:"Duplicate recipe"})),await d(t.getByRole("status")).toHaveTextContent("Duplicate selected"),await d(t.getByRole("button",{name:"Disabled control"})).toBeDisabled(),await i.clear(t.getByRole("textbox",{name:"Recipe name"})),await i.type(t.getByRole("textbox",{name:"Recipe name"}),"Updated example"),await i.click(t.getByRole("button",{name:"Save example"})),await d(t.getByRole("status")).toHaveTextContent("Saved: Updated example")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source}}};const M=["SharedControls"];export{r as SharedControls,M as __namedExportsOrder,I as default};

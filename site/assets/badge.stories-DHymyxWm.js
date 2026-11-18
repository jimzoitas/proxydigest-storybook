import{j as i,r as p}from"./iframe-BPqeFqF_.js";import{B as m,a as d}from"./badge-h-1BWkpz.js";import{B as l}from"./catalog.examples-DJNq9Tpb.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CY8j4oTw.js";import"./Indicator-D-WhyHdK.js";import"./loader-circle-Di0UvZN9.js";import"./input-jo3goDR4.js";import"./textarea-BRyeuo5x.js";import"./label-TsleLH93.js";import"./checkbox-N6zN72Sw.js";import"./minus-LBppxXmt.js";import"./radio-group-Hfc2ey6v.js";import"./circle-eENTCEVT.js";import"./slider-KqirshxU.js";import"./stringifyLocale-BMPUsiav.js";import"./card-jpHfd9SG.js";import"./alert-BPyV9DXK.js";import"./avatar-CCIuNEdG.js";import"./separator-DG9-XOmg.js";import"./Separator-C-DTjUAn.js";import"./skeleton-Bqtcu_hj.js";import"./progress-DAYpipkI.js";import"./tabs-DLNnBJ8Y.js";import"./accordion-d8bSI3UL.js";import"./accordion-B5M3HWOz.js";import"./useCollapsiblePanel-By72snYP.js";import"./collapsible-Clx_FpOz.js";import"./dialog-C3j1F8hO.js";import"./overlay-dialog-9d4oFPMz.js";import"./sheet-DvHAUoAm.js";import"./alert-dialog-BxHi0KtQ.js";import"./hover-card-CyAi-9AY.js";import"./dropdown-menu-dGPn6CNe.js";import"./menu-BoQpY8ab.js";import"./chevron-right-Cjk-HvYK.js";import"./context-menu-1h4EV6w2.js";import"./calendar-DQNPJ0mO.js";import"./chevron-left-BXBACkqQ.js";import"./resizable-Bgg8Q7qz.js";import"./use-mobile-DD1_lPiH.js";import"./grip-vertical-CrMeTnda.js";import"./table-KaLg_9UT.js";import"./search-field-DpJ5Lg1i.js";import"./index.module-LPyEgvGY.js";const{expect:u,userEvent:v,within:g}=__STORYBOOK_MODULE_TEST__;function y({children:t,...e}){const[s,c]=p.useState(!1);return s?i.jsx("output",{children:"Label removed"}):i.jsxs(m,{...e,children:[t,e.layout==="action"&&i.jsx(d,{"aria-label":`Remove ${String(t)}`,onClick:()=>c(!0)})]})}const mt={title:"Components/Data Display/Badge",component:m,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["variant","layout","children"]},docs:{description:{component:"Compact status or metadata label. Existing default, secondary, destructive, outline and reverse variants retain their contracts. Information is a quiet outlined metadata treatment for document types, tags and import-review labels; its fill stays stable on hover. Badge remains a span. Use layout=action for a 4px gap and 4px trailing inset around a separate BadgeRemove control. Label, optional icon and any independent selection action remain caller-owned children. BadgeRemove requires a translated aria-label, defaults to type=button and forwards disabled, events and ref. Omit removal for read-only values; do not wrap the entire badge in a button when it contains another action. Data-display tokens own all Badge parts."}}},render:t=>i.jsx(y,{...t},`${t.variant}-${t.layout}-${String(t.children)}`),args:{variant:"default",layout:"label",children:"Draft"},argTypes:{variant:{control:"select",options:["default","secondary","destructive","outline","reverse","information"]},layout:{control:"inline-radio",options:["label","action"],description:"Label-only geometry, or room for a separate trailing action. Does not add interaction to the badge itself."},children:{control:"text"}}},a={},o={...l},r={args:{variant:"information",children:"Specification"}},n={args:{variant:"secondary",layout:"action",children:"Oat drinks"},play:async({canvasElement:t})=>{const e=g(t);e.getByRole("button",{name:"Remove Oat drinks"}).focus(),await v.keyboard("{Enter}"),await u(e.getByRole("status")).toHaveTextContent("Label removed")}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  ...Badges
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "information",
    children: "Specification"
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "secondary",
    layout: "action",
    children: "Oat drinks"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const remove = canvas.getByRole("button", {
      name: "Remove Oat drinks"
    });
    remove.focus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("status")).toHaveTextContent("Label removed");
  }
}`,...n.parameters?.docs?.source}}};const ct=["Playground","ExistingExample","Information","Removable"];export{o as ExistingExample,r as Information,a as Playground,n as Removable,ct as __namedExportsOrder,mt as default};

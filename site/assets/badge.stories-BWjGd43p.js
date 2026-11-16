import{j as i,r as p}from"./iframe-CNrmOxUU.js";import{B as m,a as d}from"./badge-Dkeo1nUP.js";import{B as l}from"./catalog.examples-eO6wUhzd.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DCLvV-6D.js";import"./Indicator-Dxr9oOG7.js";import"./loader-circle-CY8Ux3nL.js";import"./input-D0WTQGcE.js";import"./textarea-2pjUj096.js";import"./label-C0H0vs4m.js";import"./checkbox-CNPoe955.js";import"./minus-BtIINb55.js";import"./radio-group-DCl_1TuQ.js";import"./circle-Dsy9hFyy.js";import"./slider-Cu4YxG0Z.js";import"./stringifyLocale-BMPUsiav.js";import"./card-DyQFYPXv.js";import"./alert-DmESaPde.js";import"./avatar-BF8x4I50.js";import"./separator-CY0axqhH.js";import"./Separator-CZGwFj8V.js";import"./skeleton-15SZqd6J.js";import"./progress-wHWw1xWW.js";import"./tabs-CoSfMWRI.js";import"./accordion-CALr-DYO.js";import"./accordion-_PUOocUf.js";import"./useCollapsiblePanel-BLgqIzxM.js";import"./collapsible-DLvPSKvr.js";import"./dialog-C48ISP_I.js";import"./overlay-dialog-D9Z2ASxw.js";import"./sheet-BArGBHME.js";import"./alert-dialog-c3YT2Ewq.js";import"./hover-card-Bnq_U3OD.js";import"./dropdown-menu-BY4BlVki.js";import"./menu-CpdC5Mol.js";import"./chevron-right-DuVoHRiK.js";import"./context-menu-hk1LNUHk.js";import"./calendar-DC9jsri-.js";import"./chevron-left-Bz-2x9ti.js";import"./resizable-C2FjG4-0.js";import"./use-mobile-aXhyYgQ4.js";import"./grip-vertical-D7TV5BqO.js";import"./table-DPZwEaGi.js";import"./search-field-Bjw0_0dO.js";import"./index.module-C6D1NF8y.js";const{expect:u,userEvent:v,within:g}=__STORYBOOK_MODULE_TEST__;function y({children:t,...e}){const[s,c]=p.useState(!1);return s?i.jsx("output",{children:"Label removed"}):i.jsxs(m,{...e,children:[t,e.layout==="action"&&i.jsx(d,{"aria-label":`Remove ${String(t)}`,onClick:()=>c(!0)})]})}const mt={title:"Components/Data Display/Badge",component:m,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["variant","layout","children"]},docs:{description:{component:"Compact status or metadata label. Existing default, secondary, destructive, outline and reverse variants retain their contracts. Information is a quiet outlined metadata treatment for document types, tags and import-review labels; its fill stays stable on hover. Badge remains a span. Use layout=action for a 4px gap and 4px trailing inset around a separate BadgeRemove control. Label, optional icon and any independent selection action remain caller-owned children. BadgeRemove requires a translated aria-label, defaults to type=button and forwards disabled, events and ref. Omit removal for read-only values; do not wrap the entire badge in a button when it contains another action. Data-display tokens own all Badge parts."}}},render:t=>i.jsx(y,{...t},`${t.variant}-${t.layout}-${String(t.children)}`),args:{variant:"default",layout:"label",children:"Draft"},argTypes:{variant:{control:"select",options:["default","secondary","destructive","outline","reverse","information"]},layout:{control:"inline-radio",options:["label","action"],description:"Label-only geometry, or room for a separate trailing action. Does not add interaction to the badge itself."},children:{control:"text"}}},a={},o={...l},r={args:{variant:"information",children:"Specification"}},n={args:{variant:"secondary",layout:"action",children:"Oat drinks"},play:async({canvasElement:t})=>{const e=g(t);e.getByRole("button",{name:"Remove Oat drinks"}).focus(),await v.keyboard("{Enter}"),await u(e.getByRole("status")).toHaveTextContent("Label removed")}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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

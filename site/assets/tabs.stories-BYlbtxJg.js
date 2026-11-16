import{j as e}from"./iframe-CNrmOxUU.js";import{T as c,a as u,b as l,c as m}from"./tabs-CoSfMWRI.js";import{h as v}from"./catalog.examples-eO6wUhzd.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DCLvV-6D.js";import"./Indicator-Dxr9oOG7.js";import"./loader-circle-CY8Ux3nL.js";import"./input-D0WTQGcE.js";import"./textarea-2pjUj096.js";import"./label-C0H0vs4m.js";import"./checkbox-CNPoe955.js";import"./minus-BtIINb55.js";import"./radio-group-DCl_1TuQ.js";import"./circle-Dsy9hFyy.js";import"./slider-Cu4YxG0Z.js";import"./stringifyLocale-BMPUsiav.js";import"./card-DyQFYPXv.js";import"./badge-Dkeo1nUP.js";import"./alert-DmESaPde.js";import"./avatar-BF8x4I50.js";import"./separator-CY0axqhH.js";import"./Separator-CZGwFj8V.js";import"./skeleton-15SZqd6J.js";import"./progress-wHWw1xWW.js";import"./accordion-CALr-DYO.js";import"./accordion-_PUOocUf.js";import"./useCollapsiblePanel-BLgqIzxM.js";import"./collapsible-DLvPSKvr.js";import"./dialog-C48ISP_I.js";import"./overlay-dialog-D9Z2ASxw.js";import"./sheet-BArGBHME.js";import"./alert-dialog-c3YT2Ewq.js";import"./hover-card-Bnq_U3OD.js";import"./dropdown-menu-BY4BlVki.js";import"./menu-CpdC5Mol.js";import"./chevron-right-DuVoHRiK.js";import"./context-menu-hk1LNUHk.js";import"./calendar-DC9jsri-.js";import"./chevron-left-Bz-2x9ti.js";import"./resizable-C2FjG4-0.js";import"./use-mobile-aXhyYgQ4.js";import"./grip-vertical-D7TV5BqO.js";import"./table-DPZwEaGi.js";import"./search-field-Bjw0_0dO.js";import"./index.module-C6D1NF8y.js";const{expect:d,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__,pe={title:"Components/Navigation/Tabs",component:c,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["defaultValue","orientation","activationMode","appearance"]},docs:{description:{component:"Switches between related panels without route navigation. defaultValue initializes selection; value/onValueChange is controlled. activationMode chooses automatic or manual keyboard activation, and orientation chooses the keyboard axis. appearance selects pill, underline, or underline-strong. Underline keeps ingredient sheet labels at medium weight; underline-strong uses bold selection and compact vertical inset for document/proposal sections. It does not change selection, mounting or keyboard behavior. Host layout owns flex growth, overflow and hidden overflow-tab measurement. Owned by navigation tokens."}}},render:a=>e.jsxs(c,{...a,children:[e.jsxs(u,{"aria-label":"Recipe sections",children:[e.jsx(l,{value:"overview",children:"Overview"}),e.jsx(l,{value:"nutrition",children:"Nutrition"})]}),e.jsx(m,{value:"overview",children:"Recipe summary"}),e.jsx(m,{value:"nutrition",children:"Nutrition information"})]},a.defaultValue),args:{defaultValue:"overview",orientation:"horizontal",activationMode:"automatic",appearance:"pill"},argTypes:{defaultValue:{control:"select",options:["overview","nutrition"]},orientation:{control:"select",options:["horizontal","vertical"]},activationMode:{control:"select",options:["automatic","manual"]},appearance:{control:"inline-radio",options:["pill","underline","underline-strong"]}}},o={},r={...v},t={play:async({canvasElement:a})=>{const s=b(a),p=s.getByRole("tab",{name:"Nutrition"});await g.click(p),await d(p).toHaveAttribute("aria-selected","true"),await d(s.getByRole("tabpanel")).toHaveTextContent("Nutrition information")}},n={args:{appearance:"underline"},play:t.play},i={args:{appearance:"underline-strong"},play:t.play};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  ...TabPanels
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const tab = canvas.getByRole("tab", {
      name: "Nutrition"
    });
    await userEvent.click(tab);
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Nutrition information");
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "underline"
  },
  play: SwitchPanels.play
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "underline-strong"
  },
  play: SwitchPanels.play
}`,...i.parameters?.docs?.source}}};const ce=["Playground","ExistingExample","SwitchPanels","Underline","StrongUnderline"];export{r as ExistingExample,o as Playground,i as StrongUnderline,t as SwitchPanels,n as Underline,ce as __namedExportsOrder,pe as default};

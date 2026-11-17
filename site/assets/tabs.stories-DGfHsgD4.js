import{j as e}from"./iframe-BUYvqojb.js";import{T as c,a as u,b as l,c as m}from"./tabs-B3GEtSng.js";import{h as v}from"./catalog.examples-uC4bdQHe.js";import"./preload-helper-PPVm8Dsz.js";import"./button-E1P9U0l7.js";import"./Indicator-s8N6TCvb.js";import"./loader-circle-DGnXu8Am.js";import"./input-hpi2s7KK.js";import"./textarea-BfG51GQj.js";import"./label-D0aty6LX.js";import"./checkbox-CUwwtwtS.js";import"./minus-BrWs8s8L.js";import"./radio-group-BKScAL4d.js";import"./circle-BUHAxp54.js";import"./slider-Di4ct-pC.js";import"./stringifyLocale-BMPUsiav.js";import"./card-CZ-gSvQB.js";import"./badge-Cx_pE7N0.js";import"./alert-C8SZpS2s.js";import"./avatar-BpD1WJst.js";import"./separator-Dwk_2pS2.js";import"./Separator-QYl7fCgp.js";import"./skeleton-svpF5_iz.js";import"./progress-D7GcycCn.js";import"./accordion-BRDE0EQU.js";import"./accordion-QlntDXNi.js";import"./useCollapsiblePanel-DgktAVh1.js";import"./collapsible-DzpN9VOt.js";import"./dialog-CUkse23B.js";import"./overlay-dialog-DlAH9sob.js";import"./sheet-BjvXOhzX.js";import"./alert-dialog-Ce7706rD.js";import"./hover-card-C1imsuhx.js";import"./dropdown-menu-C98lbUqj.js";import"./menu-CRzVkpHX.js";import"./chevron-right-Bp52iU-K.js";import"./context-menu-B1Yg3yLE.js";import"./calendar-DxEYBShg.js";import"./chevron-left-sdWvZwMU.js";import"./resizable-kPIzhQqZ.js";import"./use-mobile-9YnURjwY.js";import"./grip-vertical-DvDEcdFd.js";import"./table-D2RCl6Qv.js";import"./search-field-DJuMOTnx.js";import"./index.module-Qu6aMwLF.js";const{expect:d,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__,pe={title:"Components/Navigation/Tabs",component:c,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["defaultValue","orientation","activationMode","appearance"]},docs:{description:{component:"Switches between related panels without route navigation. defaultValue initializes selection; value/onValueChange is controlled. activationMode chooses automatic or manual keyboard activation, and orientation chooses the keyboard axis. appearance selects pill, underline, or underline-strong. Underline keeps ingredient sheet labels at medium weight; underline-strong uses bold selection and compact vertical inset for document/proposal sections. It does not change selection, mounting or keyboard behavior. Host layout owns flex growth, overflow and hidden overflow-tab measurement. Owned by navigation tokens."}}},render:a=>e.jsxs(c,{...a,children:[e.jsxs(u,{"aria-label":"Recipe sections",children:[e.jsx(l,{value:"overview",children:"Overview"}),e.jsx(l,{value:"nutrition",children:"Nutrition"})]}),e.jsx(m,{value:"overview",children:"Recipe summary"}),e.jsx(m,{value:"nutrition",children:"Nutrition information"})]},a.defaultValue),args:{defaultValue:"overview",orientation:"horizontal",activationMode:"automatic",appearance:"pill"},argTypes:{defaultValue:{control:"select",options:["overview","nutrition"]},orientation:{control:"select",options:["horizontal","vertical"]},activationMode:{control:"select",options:["automatic","manual"]},appearance:{control:"inline-radio",options:["pill","underline","underline-strong"]}}},o={},r={...v},t={play:async({canvasElement:a})=>{const s=b(a),p=s.getByRole("tab",{name:"Nutrition"});await g.click(p),await d(p).toHaveAttribute("aria-selected","true"),await d(s.getByRole("tabpanel")).toHaveTextContent("Nutrition information")}},n={args:{appearance:"underline"},play:t.play},i={args:{appearance:"underline-strong"},play:t.play};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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

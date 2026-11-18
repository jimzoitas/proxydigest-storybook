import{j as e}from"./iframe-DtSphGVc.js";import{T as c,a as u,b as l,c as m}from"./tabs-BIq0wmW4.js";import{h as v}from"./catalog.examples-DgTkKg0o.js";import"./preload-helper-PPVm8Dsz.js";import"./button-fZ8R-AvC.js";import"./Indicator-Bp04mC6S.js";import"./loader-circle-CKvt71yS.js";import"./input-DyU61ZsC.js";import"./textarea-BpsJnVJj.js";import"./label-DGVYlsMJ.js";import"./checkbox-DKGlpd5l.js";import"./minus-BGao5gPV.js";import"./radio-group-CaS_v-G2.js";import"./circle-Vcizducv.js";import"./slider-Dga7srkC.js";import"./stringifyLocale-BMPUsiav.js";import"./card-Cr4V98kL.js";import"./badge-DMHfI2ir.js";import"./alert-BANXDBwS.js";import"./avatar-Pop3EMXF.js";import"./separator-BwdFwkiw.js";import"./Separator-zO4vqkbE.js";import"./skeleton-DVv_kbQS.js";import"./progress-QM9HUDHE.js";import"./accordion-DVah6sD4.js";import"./accordion-DNPPG7Rv.js";import"./useCollapsiblePanel-DXBRTza6.js";import"./collapsible-BSLT47gP.js";import"./dialog-BC8ikXUj.js";import"./overlay-dialog-C1iZUqKV.js";import"./sheet-XDjP6Zxs.js";import"./alert-dialog-DsvSV-1c.js";import"./hover-card-NRVlLetE.js";import"./dropdown-menu-A5VXVQeg.js";import"./menu-DdGXGi9E.js";import"./chevron-right-BQGQi5Mt.js";import"./context-menu-CHn8BPMZ.js";import"./calendar-Di89Foh6.js";import"./chevron-left-CEfN2o5r.js";import"./resizable-dSlb91lb.js";import"./use-mobile-1tRm5BE4.js";import"./grip-vertical-RluI_O8_.js";import"./table-CdzGNTCA.js";import"./search-field-DZVst60G.js";import"./index.module-DhLSCc3a.js";const{expect:d,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__,pe={title:"Components/Navigation/Tabs",component:c,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["defaultValue","orientation","activationMode","appearance"]},docs:{description:{component:"Switches between related panels without route navigation. defaultValue initializes selection; value/onValueChange is controlled. activationMode chooses automatic or manual keyboard activation, and orientation chooses the keyboard axis. appearance selects pill, underline, or underline-strong. Underline keeps ingredient sheet labels at medium weight; underline-strong uses bold selection and compact vertical inset for document/proposal sections. It does not change selection, mounting or keyboard behavior. Host layout owns flex growth, overflow and hidden overflow-tab measurement. Owned by navigation tokens."}}},render:a=>e.jsxs(c,{...a,children:[e.jsxs(u,{"aria-label":"Recipe sections",children:[e.jsx(l,{value:"overview",children:"Overview"}),e.jsx(l,{value:"nutrition",children:"Nutrition"})]}),e.jsx(m,{value:"overview",children:"Recipe summary"}),e.jsx(m,{value:"nutrition",children:"Nutrition information"})]},a.defaultValue),args:{defaultValue:"overview",orientation:"horizontal",activationMode:"automatic",appearance:"pill"},argTypes:{defaultValue:{control:"select",options:["overview","nutrition"]},orientation:{control:"select",options:["horizontal","vertical"]},activationMode:{control:"select",options:["automatic","manual"]},appearance:{control:"inline-radio",options:["pill","underline","underline-strong"]}}},o={},r={...v},t={play:async({canvasElement:a})=>{const s=b(a),p=s.getByRole("tab",{name:"Nutrition"});await g.click(p),await d(p).toHaveAttribute("aria-selected","true"),await d(s.getByRole("tabpanel")).toHaveTextContent("Nutrition information")}},n={args:{appearance:"underline"},play:t.play},i={args:{appearance:"underline-strong"},play:t.play};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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

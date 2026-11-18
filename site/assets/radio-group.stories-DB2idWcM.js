import{j as n}from"./iframe-DtSphGVc.js";/* empty css                      */import{R as p,a as d}from"./radio-group-CaS_v-G2.js";import{L as c}from"./label-DGVYlsMJ.js";import{R as l}from"./catalog.examples-DgTkKg0o.js";import"./preload-helper-PPVm8Dsz.js";import"./checkbox-DKGlpd5l.js";import"./minus-BGao5gPV.js";import"./circle-Vcizducv.js";import"./button-fZ8R-AvC.js";import"./Indicator-Bp04mC6S.js";import"./loader-circle-CKvt71yS.js";import"./input-DyU61ZsC.js";import"./textarea-BpsJnVJj.js";import"./slider-Dga7srkC.js";import"./stringifyLocale-BMPUsiav.js";import"./card-Cr4V98kL.js";import"./badge-DMHfI2ir.js";import"./alert-BANXDBwS.js";import"./avatar-Pop3EMXF.js";import"./separator-BwdFwkiw.js";import"./Separator-zO4vqkbE.js";import"./skeleton-DVv_kbQS.js";import"./progress-QM9HUDHE.js";import"./tabs-BIq0wmW4.js";import"./accordion-DVah6sD4.js";import"./accordion-DNPPG7Rv.js";import"./useCollapsiblePanel-DXBRTza6.js";import"./collapsible-BSLT47gP.js";import"./dialog-BC8ikXUj.js";import"./overlay-dialog-C1iZUqKV.js";import"./sheet-XDjP6Zxs.js";import"./alert-dialog-DsvSV-1c.js";import"./hover-card-NRVlLetE.js";import"./dropdown-menu-A5VXVQeg.js";import"./menu-DdGXGi9E.js";import"./chevron-right-BQGQi5Mt.js";import"./context-menu-CHn8BPMZ.js";import"./calendar-Di89Foh6.js";import"./chevron-left-CEfN2o5r.js";import"./resizable-dSlb91lb.js";import"./use-mobile-1tRm5BE4.js";import"./grip-vertical-RluI_O8_.js";import"./table-CdzGNTCA.js";import"./search-field-DZVst60G.js";import"./index.module-DhLSCc3a.js";const{expect:u,userEvent:m,within:g,waitFor:y}=__STORYBOOK_MODULE_TEST__,mo={title:"Components/Controls/Radio group",id:"components-inputs-selection-radio-group",component:p,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["size","defaultValue","orientation","disabled","required","loop"]},docs:{description:{component:"Mutually exclusive choices with arrow-key navigation. value/onValueChange uses a string; defaultValue initializes selection. orientation and loop control navigation; disabled/required apply to the group. The host owns submission. The group size is inherited by its items: sm is 24px (default), lg is 32px at a 16px root. RadioGroupItem can override size. Control-owned tokens keep all four theme mappings identical in geometry; keyboard focus highlights the own border without an outer ring."}}},render:e=>n.jsx(p,{...e,children:["draft","ready"].map(o=>n.jsxs(c,{className:"pf-story-toolbar",children:[n.jsx(d,{value:o}),o]},o))},e.defaultValue),args:{size:"sm",defaultValue:"draft",orientation:"vertical",disabled:!1,required:!1,loop:!0,"aria-label":"Recipe status"},argTypes:{size:{control:"inline-radio",options:["sm","lg"],description:"Every item inherits sm 24px (default) or lg 32px at a 16px root. An individual RadioGroupItem can override size."},defaultValue:{control:"select",options:["draft","ready"]},orientation:{control:"select",options:["horizontal","vertical"]},disabled:{control:"boolean"},required:{control:"boolean"},loop:{control:"boolean"}}},r={},t={...l},a={args:{size:"lg"}},i={args:{disabled:!0}},s={play:async({canvasElement:e})=>{const o=g(e);o.getByRole("radio",{name:"draft"}).focus(),await m.keyboard("{ArrowDown>}"),await y(()=>u(o.getByRole("radio",{name:"ready"})).toBeChecked()),await m.keyboard("{/ArrowDown}")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  ...RadioChoices
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    size: "lg"
  }
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const draft = canvas.getByRole("radio", {
      name: "draft"
    });
    draft.focus();
    // Let the primitive move focus while the arrow key is held.
    await userEvent.keyboard("{ArrowDown>}");
    await waitFor(() => expect(canvas.getByRole("radio", {
      name: "ready"
    })).toBeChecked());
    await userEvent.keyboard("{/ArrowDown}");
  }
}`,...s.parameters?.docs?.source}}};const co=["Playground","ExistingExample","Large","Disabled","KeyboardSelection"];export{i as Disabled,t as ExistingExample,s as KeyboardSelection,a as Large,r as Playground,co as __namedExportsOrder,mo as default};

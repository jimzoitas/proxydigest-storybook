import{j as n}from"./iframe-CNrmOxUU.js";/* empty css                      */import{R as p,a as d}from"./radio-group-DCl_1TuQ.js";import{L as c}from"./label-C0H0vs4m.js";import{R as l}from"./catalog.examples-eO6wUhzd.js";import"./preload-helper-PPVm8Dsz.js";import"./checkbox-CNPoe955.js";import"./minus-BtIINb55.js";import"./circle-Dsy9hFyy.js";import"./button-DCLvV-6D.js";import"./Indicator-Dxr9oOG7.js";import"./loader-circle-CY8Ux3nL.js";import"./input-D0WTQGcE.js";import"./textarea-2pjUj096.js";import"./slider-Cu4YxG0Z.js";import"./stringifyLocale-BMPUsiav.js";import"./card-DyQFYPXv.js";import"./badge-Dkeo1nUP.js";import"./alert-DmESaPde.js";import"./avatar-BF8x4I50.js";import"./separator-CY0axqhH.js";import"./Separator-CZGwFj8V.js";import"./skeleton-15SZqd6J.js";import"./progress-wHWw1xWW.js";import"./tabs-CoSfMWRI.js";import"./accordion-CALr-DYO.js";import"./accordion-_PUOocUf.js";import"./useCollapsiblePanel-BLgqIzxM.js";import"./collapsible-DLvPSKvr.js";import"./dialog-C48ISP_I.js";import"./overlay-dialog-D9Z2ASxw.js";import"./sheet-BArGBHME.js";import"./alert-dialog-c3YT2Ewq.js";import"./hover-card-Bnq_U3OD.js";import"./dropdown-menu-BY4BlVki.js";import"./menu-CpdC5Mol.js";import"./chevron-right-DuVoHRiK.js";import"./context-menu-hk1LNUHk.js";import"./calendar-DC9jsri-.js";import"./chevron-left-Bz-2x9ti.js";import"./resizable-C2FjG4-0.js";import"./use-mobile-aXhyYgQ4.js";import"./grip-vertical-D7TV5BqO.js";import"./table-DPZwEaGi.js";import"./search-field-Bjw0_0dO.js";import"./index.module-C6D1NF8y.js";const{expect:u,userEvent:m,within:g,waitFor:y}=__STORYBOOK_MODULE_TEST__,mo={title:"Components/Controls/Radio group",id:"components-inputs-selection-radio-group",component:p,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["size","defaultValue","orientation","disabled","required","loop"]},docs:{description:{component:"Mutually exclusive choices with arrow-key navigation. value/onValueChange uses a string; defaultValue initializes selection. orientation and loop control navigation; disabled/required apply to the group. The host owns submission. The group size is inherited by its items: sm is 24px (default), lg is 32px at a 16px root. RadioGroupItem can override size. Control-owned tokens keep all four theme mappings identical in geometry; keyboard focus highlights the own border without an outer ring."}}},render:e=>n.jsx(p,{...e,children:["draft","ready"].map(o=>n.jsxs(c,{className:"pf-story-toolbar",children:[n.jsx(d,{value:o}),o]},o))},e.defaultValue),args:{size:"sm",defaultValue:"draft",orientation:"vertical",disabled:!1,required:!1,loop:!0,"aria-label":"Recipe status"},argTypes:{size:{control:"inline-radio",options:["sm","lg"],description:"Every item inherits sm 24px (default) or lg 32px at a 16px root. An individual RadioGroupItem can override size."},defaultValue:{control:"select",options:["draft","ready"]},orientation:{control:"select",options:["horizontal","vertical"]},disabled:{control:"boolean"},required:{control:"boolean"},loop:{control:"boolean"}}},r={},t={...l},a={args:{size:"lg"}},i={args:{disabled:!0}},s={play:async({canvasElement:e})=>{const o=g(e);o.getByRole("radio",{name:"draft"}).focus(),await m.keyboard("{ArrowDown>}"),await y(()=>u(o.getByRole("radio",{name:"ready"})).toBeChecked()),await m.keyboard("{/ArrowDown}")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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

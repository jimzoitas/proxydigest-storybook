import{j as n}from"./iframe-BUYvqojb.js";/* empty css                      */import{R as p,a as d}from"./radio-group-BKScAL4d.js";import{L as c}from"./label-D0aty6LX.js";import{R as l}from"./catalog.examples-uC4bdQHe.js";import"./preload-helper-PPVm8Dsz.js";import"./checkbox-CUwwtwtS.js";import"./minus-BrWs8s8L.js";import"./circle-BUHAxp54.js";import"./button-E1P9U0l7.js";import"./Indicator-s8N6TCvb.js";import"./loader-circle-DGnXu8Am.js";import"./input-hpi2s7KK.js";import"./textarea-BfG51GQj.js";import"./slider-Di4ct-pC.js";import"./stringifyLocale-BMPUsiav.js";import"./card-CZ-gSvQB.js";import"./badge-Cx_pE7N0.js";import"./alert-C8SZpS2s.js";import"./avatar-BpD1WJst.js";import"./separator-Dwk_2pS2.js";import"./Separator-QYl7fCgp.js";import"./skeleton-svpF5_iz.js";import"./progress-D7GcycCn.js";import"./tabs-B3GEtSng.js";import"./accordion-BRDE0EQU.js";import"./accordion-QlntDXNi.js";import"./useCollapsiblePanel-DgktAVh1.js";import"./collapsible-DzpN9VOt.js";import"./dialog-CUkse23B.js";import"./overlay-dialog-DlAH9sob.js";import"./sheet-BjvXOhzX.js";import"./alert-dialog-Ce7706rD.js";import"./hover-card-C1imsuhx.js";import"./dropdown-menu-C98lbUqj.js";import"./menu-CRzVkpHX.js";import"./chevron-right-Bp52iU-K.js";import"./context-menu-B1Yg3yLE.js";import"./calendar-DxEYBShg.js";import"./chevron-left-sdWvZwMU.js";import"./resizable-kPIzhQqZ.js";import"./use-mobile-9YnURjwY.js";import"./grip-vertical-DvDEcdFd.js";import"./table-D2RCl6Qv.js";import"./search-field-DJuMOTnx.js";import"./index.module-Qu6aMwLF.js";const{expect:u,userEvent:m,within:g,waitFor:y}=__STORYBOOK_MODULE_TEST__,mo={title:"Components/Controls/Radio group",id:"components-inputs-selection-radio-group",component:p,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["size","defaultValue","orientation","disabled","required","loop"]},docs:{description:{component:"Mutually exclusive choices with arrow-key navigation. value/onValueChange uses a string; defaultValue initializes selection. orientation and loop control navigation; disabled/required apply to the group. The host owns submission. The group size is inherited by its items: sm is 24px (default), lg is 32px at a 16px root. RadioGroupItem can override size. Control-owned tokens keep all four theme mappings identical in geometry; keyboard focus highlights the own border without an outer ring."}}},render:e=>n.jsx(p,{...e,children:["draft","ready"].map(o=>n.jsxs(c,{className:"pf-story-toolbar",children:[n.jsx(d,{value:o}),o]},o))},e.defaultValue),args:{size:"sm",defaultValue:"draft",orientation:"vertical",disabled:!1,required:!1,loop:!0,"aria-label":"Recipe status"},argTypes:{size:{control:"inline-radio",options:["sm","lg"],description:"Every item inherits sm 24px (default) or lg 32px at a 16px root. An individual RadioGroupItem can override size."},defaultValue:{control:"select",options:["draft","ready"]},orientation:{control:"select",options:["horizontal","vertical"]},disabled:{control:"boolean"},required:{control:"boolean"},loop:{control:"boolean"}}},r={},t={...l},a={args:{size:"lg"}},i={args:{disabled:!0}},s={play:async({canvasElement:e})=>{const o=g(e);o.getByRole("radio",{name:"draft"}).focus(),await m.keyboard("{ArrowDown>}"),await y(()=>u(o.getByRole("radio",{name:"ready"})).toBeChecked()),await m.keyboard("{/ArrowDown}")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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

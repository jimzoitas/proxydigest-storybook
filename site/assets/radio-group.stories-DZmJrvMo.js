import{j as n}from"./iframe-BPqeFqF_.js";/* empty css                      */import{R as p,a as d}from"./radio-group-Hfc2ey6v.js";import{L as c}from"./label-TsleLH93.js";import{R as l}from"./catalog.examples-DJNq9Tpb.js";import"./preload-helper-PPVm8Dsz.js";import"./checkbox-N6zN72Sw.js";import"./minus-LBppxXmt.js";import"./circle-eENTCEVT.js";import"./button-CY8j4oTw.js";import"./Indicator-D-WhyHdK.js";import"./loader-circle-Di0UvZN9.js";import"./input-jo3goDR4.js";import"./textarea-BRyeuo5x.js";import"./slider-KqirshxU.js";import"./stringifyLocale-BMPUsiav.js";import"./card-jpHfd9SG.js";import"./badge-h-1BWkpz.js";import"./alert-BPyV9DXK.js";import"./avatar-CCIuNEdG.js";import"./separator-DG9-XOmg.js";import"./Separator-C-DTjUAn.js";import"./skeleton-Bqtcu_hj.js";import"./progress-DAYpipkI.js";import"./tabs-DLNnBJ8Y.js";import"./accordion-d8bSI3UL.js";import"./accordion-B5M3HWOz.js";import"./useCollapsiblePanel-By72snYP.js";import"./collapsible-Clx_FpOz.js";import"./dialog-C3j1F8hO.js";import"./overlay-dialog-9d4oFPMz.js";import"./sheet-DvHAUoAm.js";import"./alert-dialog-BxHi0KtQ.js";import"./hover-card-CyAi-9AY.js";import"./dropdown-menu-dGPn6CNe.js";import"./menu-BoQpY8ab.js";import"./chevron-right-Cjk-HvYK.js";import"./context-menu-1h4EV6w2.js";import"./calendar-DQNPJ0mO.js";import"./chevron-left-BXBACkqQ.js";import"./resizable-Bgg8Q7qz.js";import"./use-mobile-DD1_lPiH.js";import"./grip-vertical-CrMeTnda.js";import"./table-KaLg_9UT.js";import"./search-field-DpJ5Lg1i.js";import"./index.module-LPyEgvGY.js";const{expect:u,userEvent:m,within:g,waitFor:y}=__STORYBOOK_MODULE_TEST__,mo={title:"Components/Controls/Radio group",id:"components-inputs-selection-radio-group",component:p,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["size","defaultValue","orientation","disabled","required","loop"]},docs:{description:{component:"Mutually exclusive choices with arrow-key navigation. value/onValueChange uses a string; defaultValue initializes selection. orientation and loop control navigation; disabled/required apply to the group. The host owns submission. The group size is inherited by its items: sm is 24px (default), lg is 32px at a 16px root. RadioGroupItem can override size. Control-owned tokens keep all four theme mappings identical in geometry; keyboard focus highlights the own border without an outer ring."}}},render:e=>n.jsx(p,{...e,children:["draft","ready"].map(o=>n.jsxs(c,{className:"pf-story-toolbar",children:[n.jsx(d,{value:o}),o]},o))},e.defaultValue),args:{size:"sm",defaultValue:"draft",orientation:"vertical",disabled:!1,required:!1,loop:!0,"aria-label":"Recipe status"},argTypes:{size:{control:"inline-radio",options:["sm","lg"],description:"Every item inherits sm 24px (default) or lg 32px at a 16px root. An individual RadioGroupItem can override size."},defaultValue:{control:"select",options:["draft","ready"]},orientation:{control:"select",options:["horizontal","vertical"]},disabled:{control:"boolean"},required:{control:"boolean"},loop:{control:"boolean"}}},r={},t={...l},a={args:{size:"lg"}},i={args:{disabled:!0}},s={play:async({canvasElement:e})=>{const o=g(e);o.getByRole("radio",{name:"draft"}).focus(),await m.keyboard("{ArrowDown>}"),await y(()=>u(o.getByRole("radio",{name:"ready"})).toBeChecked()),await m.keyboard("{/ArrowDown}")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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

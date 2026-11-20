import{j as n}from"./iframe-Dl1lDpzy.js";/* empty css                      */import{R as p,a as d}from"./radio-group-EazDPLGI.js";import{L as c}from"./label-BP-CyVRA.js";import{R as l}from"./catalog.examples-Nul9UNSY.js";import"./preload-helper-PPVm8Dsz.js";import"./checkbox-DoW35lTr.js";import"./minus-D8gY9Q7x.js";import"./circle-CDbQ0yTh.js";import"./button-BSELBa7P.js";import"./Indicator-B4a0lBmn.js";import"./loader-circle-Nde9cJwr.js";import"./input-C8Jgleae.js";import"./textarea-rhsJmV8-.js";import"./slider--VDGeyoz.js";import"./stringifyLocale-BMPUsiav.js";import"./card-DVqCrqZF.js";import"./badge-C_gh9Fxq.js";import"./alert-BRRv5eCp.js";import"./avatar-B4aLOOGx.js";import"./separator-B86NkOt7.js";import"./Separator-DTHddR52.js";import"./skeleton-Bv6B6lMS.js";import"./progress-DyqGmlHj.js";import"./tabs-BOvK65xF.js";import"./accordion-Xj1014La.js";import"./accordion-DObkRNFr.js";import"./useCollapsiblePanel-B_jgOLxt.js";import"./collapsible-xn5OXJtJ.js";import"./dialog-Bc3pQdT_.js";import"./overlay-dialog-BFwsuOBu.js";import"./sheet-BXvHeCVK.js";import"./alert-dialog-y_SZWPbJ.js";import"./hover-card-BEzW9itM.js";import"./dropdown-menu-lQucYkwu.js";import"./menu-dmM5Em3E.js";import"./chevron-right-BoGOSJYF.js";import"./context-menu-CcIrk2OC.js";import"./calendar-BhytOQZY.js";import"./chevron-left-Bqqyj8Pi.js";import"./resizable-B_NVzpQl.js";import"./use-mobile-9rIIVi9O.js";import"./grip-vertical-Cp8YKylH.js";import"./table-BqZG1QJT.js";import"./search-field-ezvuKQT2.js";import"./index.module-CdUWkv7M.js";const{expect:u,userEvent:m,within:g,waitFor:y}=__STORYBOOK_MODULE_TEST__,mo={title:"Components/Controls/Radio group",id:"components-inputs-selection-radio-group",component:p,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["size","defaultValue","orientation","disabled","required","loop"]},docs:{description:{component:"Mutually exclusive choices with arrow-key navigation. value/onValueChange uses a string; defaultValue initializes selection. orientation and loop control navigation; disabled/required apply to the group. The host owns submission. The group size is inherited by its items: sm is 24px (default), lg is 32px at a 16px root. RadioGroupItem can override size. Control-owned tokens keep all four theme mappings identical in geometry; keyboard focus highlights the own border without an outer ring."}}},render:e=>n.jsx(p,{...e,children:["draft","ready"].map(o=>n.jsxs(c,{className:"pf-story-toolbar",children:[n.jsx(d,{value:o}),o]},o))},e.defaultValue),args:{size:"sm",defaultValue:"draft",orientation:"vertical",disabled:!1,required:!1,loop:!0,"aria-label":"Recipe status"},argTypes:{size:{control:"inline-radio",options:["sm","lg"],description:"Every item inherits sm 24px (default) or lg 32px at a 16px root. An individual RadioGroupItem can override size."},defaultValue:{control:"select",options:["draft","ready"]},orientation:{control:"select",options:["horizontal","vertical"]},disabled:{control:"boolean"},required:{control:"boolean"},loop:{control:"boolean"}}},r={},t={...l},a={args:{size:"lg"}},i={args:{disabled:!0}},s={play:async({canvasElement:e})=>{const o=g(e);o.getByRole("radio",{name:"draft"}).focus(),await m.keyboard("{ArrowDown>}"),await y(()=>u(o.getByRole("radio",{name:"ready"})).toBeChecked()),await m.keyboard("{/ArrowDown}")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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

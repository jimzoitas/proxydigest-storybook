import{j as e}from"./iframe-DdmS-fNz.js";import{S as t}from"./search-field-GHB0SdIm.js";import{i as p}from"./input-sizes-Ca1GUdUz.js";import"./preload-helper-PPVm8Dsz.js";import"./index.module-fcyvzlkE.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./search-C53QM85J.js";import"./createLucideIcon-sZc0XTcT.js";import"./input-Cn-LTbd_.js";/* empty css                    */import"./Input-CGd9pC6t.js";import"./useIsoLayoutEffect-nsFW-ifx.js";import"./useRenderElement-BMpJ4-5r.js";import"./useTimeout-DwSALQWL.js";import"./useOnMount--sR7I9EZ.js";import"./useSetFieldFocused-DgdPNaW6.js";import"./useBaseUiId-B7-HydOK.js";import"./reason-parts-DEDLZVwP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Caa-4-pt.js";const{expect:o,within:h}=__STORYBOOK_MODULE_TEST__,_={title:"Design System Package/SearchField",component:t,parameters:{controls:{include:["size","fullWidth","disabled","readOnly","placeholder","delay"]}},args:{size:"medium",fullWidth:!1,disabled:!1,readOnly:!1,placeholder:"Search...",delay:1500},argTypes:{size:{control:"inline-radio",options:p},disabled:{control:"boolean"},fullWidth:{control:"boolean"},readOnly:{control:"boolean"},placeholder:{control:"text"},delay:{control:"number"}},render:a=>e.jsx("div",{className:"pf-search-field-story-stack",children:e.jsx(t,{...a})})},l={},i={parameters:{layout:"padded",controls:{include:["size"]}},render:({size:a})=>e.jsxs("div",{className:"pf-search-field-story-stack pf-search-field-story-widths","data-testid":"search-widths",children:[e.jsx(t,{size:a,placeholder:"Standard search"}),e.jsx(t,{size:a,fullWidth:!0,placeholder:"Full-width search"})]}),play:async({canvasElement:a})=>{const s=h(a),n=s.getByRole("textbox",{name:"Standard search"}),c=s.getByRole("textbox",{name:"Full-width search"}),d=s.getByTestId("search-widths").getBoundingClientRect().width;if(d>0&&n.parentElement){const m=parseFloat(getComputedStyle(n.parentElement).maxWidth);await o(n.getBoundingClientRect().width).toBeCloseTo(Math.min(d,m),0),await o(c.getBoundingClientRect().width).toBeCloseTo(d,0)}}},r={render:a=>e.jsxs("div",{className:"pf-search-field-story-stack",children:[e.jsx(t,{...a,"aria-label":"Empty"}),e.jsx(t,{...a,"aria-label":"With value",initialValue:"Oat milk"}),e.jsx(t,{...a,"aria-label":"Disabled",disabled:!0,initialValue:"Oat milk"}),e.jsx(t,{...a,"aria-label":"Read only",readOnly:!0,initialValue:"Oat milk"}),e.jsx(t,{...a,"aria-label":"Invalid","aria-invalid":!0,initialValue:"Oat milk"})]})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: "padded",
    controls: {
      include: ["size"]
    }
  },
  render: ({
    size
  }) => <div className="pf-search-field-story-stack pf-search-field-story-widths" data-testid="search-widths">
      <SearchField size={size} placeholder="Standard search" />
      <SearchField size={size} fullWidth placeholder="Full-width search" />
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const standard = canvas.getByRole("textbox", {
      name: "Standard search"
    });
    const full = canvas.getByRole("textbox", {
      name: "Full-width search"
    });
    const available = canvas.getByTestId("search-widths").getBoundingClientRect().width;
    if (available > 0 && standard.parentElement) {
      const standardMax = parseFloat(getComputedStyle(standard.parentElement).maxWidth);
      await expect(standard.getBoundingClientRect().width).toBeCloseTo(Math.min(available, standardMax), 0);
      await expect(full.getBoundingClientRect().width).toBeCloseTo(available, 0);
    }
  }
}`,...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-search-field-story-stack">
      <SearchField {...args} aria-label="Empty" />
      <SearchField {...args} aria-label="With value" initialValue="Oat milk" />
      <SearchField {...args} aria-label="Disabled" disabled initialValue="Oat milk" />
      <SearchField {...args} aria-label="Read only" readOnly initialValue="Oat milk" />
      <SearchField {...args} aria-label="Invalid" aria-invalid initialValue="Oat milk" />
    </div>
}`,...r.parameters?.docs?.source}}};const M=["Playground","Widths","States"];export{l as Playground,r as States,i as Widths,M as __namedExportsOrder,_ as default};

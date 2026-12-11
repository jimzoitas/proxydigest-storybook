import{r as u,j as e}from"./iframe-DYGtioNv.js";import{c as B}from"./index.module-DuZLTSKb.js";import{c as C}from"./cn-M6QGW1UD.js";import{S as k}from"./search-CSyrYKaS.js";import{I as E}from"./input-DeAEI-xx.js";import{i as R}from"./input-sizes-Ca1GUdUz.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-B30igjAy.js";/* empty css                    */import"./Input-LOXT-S9D.js";import"./useIsoLayoutEffect-BXLmo7rr.js";import"./useRenderElement-DR3yhRnt.js";import"./useTimeout-Do_ZeejS.js";import"./useOnMount-B-3VP2wt.js";import"./useSetFieldFocused-CrNVGihK.js";import"./useBaseUiId-NKF3W0KO.js";import"./reason-parts-DHJMwsQt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-MzWuq7IR.js";function t({className:a,placeholder:s,onSearch:r,initialValue:i="",delay:l=1500,fullWidth:c=!1,readOnly:f,disabled:y,id:g,"aria-label":S,"aria-labelledby":b,...w}){const[j,v]=u.useState(i),[F,O]=u.useState(i);i!==F&&(O(i),v(i));const m=B(p=>r?.(p),l,{maxWait:l});u.useEffect(()=>()=>m.cancel(),[m,i]);const T=p=>{if(f||y)return;const h=p.target.value;v(h),l===0?r?.(h):m(h)};return e.jsxs("div",{className:C("pf-search-field",a),"data-full-width":c||void 0,children:[e.jsx("span",{className:"pf-search-field-icon","aria-hidden":"true",children:e.jsx(k,{})}),e.jsx(E,{...w,id:g,className:"pf-search-field-input",readOnly:f,disabled:y,"aria-label":S??(b||g?void 0:s),"aria-labelledby":b,placeholder:s,value:j,onChange:T})]})}t.__docgenInfo={description:"A search input with a leading icon. Typing updates the field at once, `onSearch` follows after `delay`.",methods:[],displayName:"SearchField",props:{placeholder:{required:!0,tsType:{name:"string"},description:"Shown in the empty field. Also its accessible name when no label is given."},onSearch:{required:!1,tsType:{name:"signature",type:"function",raw:"(term: string) => void",signature:{arguments:[{type:{name:"string"},name:"term"}],return:{name:"void"}}},description:"Called with the term after `delay` ms. A delay of 0 calls it on every change."},initialValue:{required:!1,tsType:{name:"string"},description:"Starting text. The field resets to it whenever it changes.",defaultValue:{value:'""',computed:!1}},delay:{required:!1,tsType:{name:"number"},description:"Debounce in milliseconds.",defaultValue:{value:"1500",computed:!1}},fullWidth:{required:!1,tsType:{name:"boolean"},description:"Fill the available inline space, including in panes wider than the standard search measure.",defaultValue:{value:"false",computed:!1}}}};const{expect:x,within:W}=__STORYBOOK_MODULE_TEST__,$={title:"Design System Package/SearchField",component:t,parameters:{controls:{include:["size","fullWidth","disabled","readOnly","placeholder","delay"]}},args:{size:"medium",fullWidth:!1,disabled:!1,readOnly:!1,placeholder:"Search...",delay:1500},argTypes:{size:{control:"inline-radio",options:R},disabled:{control:"boolean"},fullWidth:{control:"boolean"},readOnly:{control:"boolean"},placeholder:{control:"text"},delay:{control:"number"}},render:a=>e.jsx("div",{className:"pf-search-field-story-stack",children:e.jsx(t,{...a})})},n={},d={parameters:{layout:"padded",controls:{include:["size"]}},render:({size:a})=>e.jsxs("div",{className:"pf-search-field-story-stack pf-search-field-story-widths","data-testid":"search-widths",children:[e.jsx(t,{size:a,placeholder:"Standard search"}),e.jsx(t,{size:a,fullWidth:!0,placeholder:"Full-width search"})]}),play:async({canvasElement:a})=>{const s=W(a),r=s.getByRole("textbox",{name:"Standard search"}),i=s.getByRole("textbox",{name:"Full-width search"}),l=s.getByTestId("search-widths").getBoundingClientRect().width;if(l>0&&r.parentElement){const c=parseFloat(getComputedStyle(r.parentElement).maxWidth);await x(r.getBoundingClientRect().width).toBeCloseTo(Math.min(l,c),0),await x(i.getBoundingClientRect().width).toBeCloseTo(l,0)}}},o={render:a=>e.jsxs("div",{className:"pf-search-field-story-stack",children:[e.jsx(t,{...a,"aria-label":"Empty"}),e.jsx(t,{...a,"aria-label":"With value",initialValue:"Oat milk"}),e.jsx(t,{...a,"aria-label":"Disabled",disabled:!0,initialValue:"Oat milk"}),e.jsx(t,{...a,"aria-label":"Read only",readOnly:!0,initialValue:"Oat milk"}),e.jsx(t,{...a,"aria-label":"Invalid","aria-invalid":!0,initialValue:"Oat milk"})]})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-search-field-story-stack">
      <SearchField {...args} aria-label="Empty" />
      <SearchField {...args} aria-label="With value" initialValue="Oat milk" />
      <SearchField {...args} aria-label="Disabled" disabled initialValue="Oat milk" />
      <SearchField {...args} aria-label="Read only" readOnly initialValue="Oat milk" />
      <SearchField {...args} aria-label="Invalid" aria-invalid initialValue="Oat milk" />
    </div>
}`,...o.parameters?.docs?.source}}};const ee=["Playground","Widths","States"];export{n as Playground,o as States,d as Widths,ee as __namedExportsOrder,$ as default};

import{r as o,j as e}from"./iframe-xI1j1b_o.js";import{T as C}from"./Typography-DTM2SBH9.js";import{c as u}from"./cn-a2cGjBH1.js";import{u as A}from"./useTranslation-1H2542FT.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-RJJo1zkj.js";/* empty css                 */import"./overlay-anchored-BtpiW7I6.js";import"./numeric-defaults-DiayYBSE.js";import"./slot-D77Wndzu.js";import"./useRender-Cy_roN-4.js";import"./useRenderElement-CGWbO3nQ.js";import"./TooltipProvider-CJEiepcZ.js";import"./ReactStore-B0BLWKip.js";import"./index-DClYGCIA.js";import"./index-q7ieZRKB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bf5OmBST.js";import"./useIsoLayoutEffect--llidEPv.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CKlxDZio.js";import"./with-selector-Cj9_bQIR.js";import"./FloatingRootStore-B1draC7u.js";import"./useOpenChangeComplete-GVXJCAxk.js";import"./useAnimationFrame-Dgu5lIiX.js";import"./useOnMount-CJnAtO0A.js";import"./useTimeout-CCt-75gP.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DCWLHRB3.js";import"./store-B7AVgYML.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DPDjY2EL.js";import"./useBaseUiId-DNZWnl3d.js";import"./safePolygon-D8GrujP_.js";import"./useFocus-Cwm70KZl.js";import"./usePopupHandleStore-D7MSgakH.js";import"./FloatingPortalLite-CuTl7IFO.js";import"./usePositioner-BCYZlM-V.js";import"./DirectionContext-CWXZ22ls.js";import"./as-child-button-B5utjE5g.js";import"./overlay-events-CyiZ2Vt-.js";/* empty css                            */import"./PopoverPopup-BZ9rJQri.js";import"./useButton-BR1NpAqu.js";import"./useTriggerFocusGuards-9cV1jxLb.js";import"./useOpenInteractionType-fw1fbTgQ.js";import"./useValueChanged-Dvob7QDw.js";import"./inertValue-yuipz2q_.js";import"./useTriggerSwitchTransition-Vlp59E0l.js";import"./useAnchoredPopupScrollLock-4skJWKR2.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BSztz7fr.js";import"./PreviewCardPopup-U8b3ITxq.js";import"./use-group-length-O4TXhUCS.js";import"./clsx-B-dksMZM.js";const W=[0,1,2,3,4,5,6,7,8,9,10];function l({title:t,value:s,onValueChange:i,disabled:n=!1,showReference:j=!0,intensityLabels:N,className:L}){const{t:a}=A("common"),V=o.useMemo(()=>[{value:0,label:a("intensitySlider.levels.none")},{value:1,label:a("intensitySlider.levels.veryWeak")},{value:2,label:a("intensitySlider.levels.weak")},{value:3,label:a("intensitySlider.levels.mild")},{value:4,label:a("intensitySlider.levels.lightModerate")},{value:5,label:a("intensitySlider.levels.moderate")},{value:6,label:a("intensitySlider.levels.moderateStrong")},{value:7,label:a("intensitySlider.levels.strong")},{value:8,label:a("intensitySlider.levels.veryStrong")},{value:9,label:a("intensitySlider.levels.extremelyStrong")},{value:10,label:a("intensitySlider.levels.maximumDominant")}],[a]),T=N??V,M=T.find(r=>r.value===s)?.label??"",I=r=>{!n&&i&&i(r)};return e.jsxs("div",{className:u("pf-intensity-scale-root",L),children:[e.jsxs("div",{className:"pf-intensity-scale-header",children:[e.jsx(C,{variant:"body",className:"pf-intensity-scale-title",children:t}),e.jsxs("div",{className:"pf-intensity-scale-value-row",children:[e.jsx("span",{className:"pf-intensity-scale-value",children:s}),e.jsx("span",{className:"pf-intensity-scale-description",children:M})]})]}),e.jsxs("div",{className:"pf-intensity-scale-track-region",children:[e.jsx("div",{className:"pf-intensity-scale-track",style:{background:"var(--group-control-color-fill-intensity-track)"}}),e.jsx("div",{className:"pf-intensity-scale-markers",children:W.map(r=>{const c=r===s;return e.jsx("button",{type:"button",onClick:()=>I(r),disabled:n,className:u("pf-intensity-scale-marker",c?"pf-intensity-scale-selected":"pf-intensity-scale-unselected",n&&"pf-intensity-scale-disabled"),children:r},r)})})]}),j&&e.jsxs("div",{className:"pf-intensity-scale-reference",children:[e.jsx(C,{variant:"footnote",className:"pf-intensity-scale-reference-title",children:a("intensitySlider.referenceTitle")}),e.jsx("div",{className:"pf-intensity-scale-reference-grid",children:T.map(r=>{const c=r.value===s;return e.jsxs("div",{className:"pf-intensity-scale-reference-row",children:[e.jsxs("span",{className:u("pf-intensity-scale-reference-text",c?"pf-intensity-scale-selected":"pf-intensity-scale-reference-muted"),children:[r.value,":"]}),e.jsx("span",{className:u("pf-intensity-scale-reference-text",c?"pf-intensity-scale-selected":"pf-intensity-scale-reference-muted"),children:r.label})]},r.value)})})]})]})}l.__docgenInfo={description:"",methods:[],displayName:"IntensitySlider",props:{title:{required:!0,tsType:{name:"string"},description:'The title/label for the slider (e.g., "Floral", "Sweet", etc.)'},value:{required:!0,tsType:{name:"union",raw:"0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10",elements:[{name:"literal",value:"0"},{name:"literal",value:"1"},{name:"literal",value:"2"},{name:"literal",value:"3"},{name:"literal",value:"4"},{name:"literal",value:"5"},{name:"literal",value:"6"},{name:"literal",value:"7"},{name:"literal",value:"8"},{name:"literal",value:"9"},{name:"literal",value:"10"}]},description:"The current intensity value (0-10)"},onValueChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: IntensityLevel) => void",signature:{arguments:[{type:{name:"union",raw:"0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10",elements:[{name:"literal",value:"0"},{name:"literal",value:"1"},{name:"literal",value:"2"},{name:"literal",value:"3"},{name:"literal",value:"4"},{name:"literal",value:"5"},{name:"literal",value:"6"},{name:"literal",value:"7"},{name:"literal",value:"8"},{name:"literal",value:"9"},{name:"literal",value:"10"}]},name:"value"}],return:{name:"void"}}},description:"Callback when value changes"},disabled:{required:!1,tsType:{name:"boolean"},description:"Whether the slider is disabled",defaultValue:{value:"false",computed:!1}},showReference:{required:!1,tsType:{name:"boolean"},description:"Whether to show the reference legend below the slider",defaultValue:{value:"true",computed:!1}},intensityLabels:{required:!1,tsType:{name:"Array",elements:[{name:"IntensityLabel"}],raw:"IntensityLabel[]"},description:"Custom intensity labels (defaults to standard 0-10 scale)"},className:{required:!1,tsType:{name:"string"},description:"Additional class name for the container"}}};const{expect:m,userEvent:k,within:E}=__STORYBOOK_MODULE_TEST__,Pe={title:"Components/Controls/Intensity Slider",id:"components-intensityslider",component:l,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{value:{control:{type:"range",min:0,max:10,step:1},description:"The current intensity value (0-10)"},title:{control:"text",description:"The title/label for the slider"},showReference:{control:"boolean",description:"Whether to show the reference legend below the slider"},disabled:{control:"boolean",description:"Whether the slider is disabled"}},decorators:[t=>e.jsx("div",{className:"pf-story-intensity-slider-preview-card",children:e.jsx(t,{})})]},d={args:{title:"Floral",value:5,showReference:!0,disabled:!1}},p={args:{title:"Sweet",value:0,showReference:!0}},v={args:{title:"Citrus",value:1,showReference:!0}},y={args:{title:"Woody",value:3,showReference:!0}},f={args:{title:"Spicy",value:7,showReference:!0}},h={args:{title:"Menthol",value:10,showReference:!0}},g={args:{title:"Fruity",value:6,showReference:!1}},b={args:{title:"Herbal",value:4,showReference:!0,disabled:!0}};function q(){const[t,s]=o.useState(5);return e.jsx(l,{title:"Floral",value:t,onValueChange:s,showReference:!0})}const w={args:{title:"Floral",value:5},render:()=>e.jsx(q,{}),play:async({canvasElement:t})=>{const s=E(t),i=s.getAllByRole("button");await m(i).toHaveLength(11),await k.click(s.getByRole("button",{name:"7"})),await m(t.querySelector(".pf-intensity-scale-value")).toHaveTextContent("7");const n=s.getByRole("button",{name:"8"});n.focus(),await k.keyboard(" "),await m(t.querySelector(".pf-intensity-scale-value")).toHaveTextContent("8"),await m(n).toHaveClass("pf-intensity-scale-selected")}};function F(){const[t,s]=o.useState(5),[i,n]=o.useState(3),[j,N]=o.useState(7);return e.jsxs("div",{className:"pf-story-intensity-slider-comparison-list",children:[e.jsx(l,{title:"Floral",value:t,onValueChange:s,showReference:!1}),e.jsx(l,{title:"Sweet",value:i,onValueChange:n,showReference:!1}),e.jsx(l,{title:"Woody",value:j,onValueChange:N,showReference:!0})]})}const S={args:{title:"Multiple",value:5},render:()=>e.jsx(F,{}),decorators:[t=>e.jsx("div",{className:"pf-story-intensity-slider-preview-card",children:e.jsx(t,{})})]},_=[{value:0,label:"Absent"},{value:1,label:"Barely Detectable"},{value:2,label:"Faint"},{value:3,label:"Light"},{value:4,label:"Mild"},{value:5,label:"Medium"},{value:6,label:"Pronounced"},{value:7,label:"Intense"},{value:8,label:"Very Intense"},{value:9,label:"Overwhelming"},{value:10,label:"Maximum"}],x={args:{title:"Bitterness",value:6,showReference:!0,intensityLabels:_}};function B(){return e.jsx("div",{className:"pf-story-intensity-slider-examples",children:[0,2,5,8,10].map(t=>e.jsx(l,{title:`Value ${t}`,value:t,showReference:!1},t))})}const R={args:{title:"Showcase",value:5},render:()=>e.jsx(B,{}),decorators:[t=>e.jsx("div",{className:"pf-story-intensity-slider-preview-card",children:e.jsx(t,{})})]};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Floral",
    value: 5,
    showReference: true,
    disabled: false
  }
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Sweet",
    value: 0,
    showReference: true
  }
}`,...p.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Citrus",
    value: 1,
    showReference: true
  }
}`,...v.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Woody",
    value: 3,
    showReference: true
  }
}`,...y.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Spicy",
    value: 7,
    showReference: true
  }
}`,...f.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Menthol",
    value: 10,
    showReference: true
  }
}`,...h.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Fruity",
    value: 6,
    showReference: false
  }
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Herbal",
    value: 4,
    showReference: true,
    disabled: true
  }
}`,...b.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Floral",
    value: 5
  },
  render: () => <InteractiveSlider />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const markers = canvas.getAllByRole("button");
    await expect(markers).toHaveLength(11);
    await userEvent.click(canvas.getByRole("button", {
      name: "7"
    }));
    await expect(canvasElement.querySelector(".pf-intensity-scale-value")).toHaveTextContent("7");
    const next = canvas.getByRole("button", {
      name: "8"
    });
    next.focus();
    await userEvent.keyboard(" ");
    await expect(canvasElement.querySelector(".pf-intensity-scale-value")).toHaveTextContent("8");
    await expect(next).toHaveClass("pf-intensity-scale-selected");
  }
}`,...w.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Multiple",
    value: 5
  },
  render: () => <MultipleSliders />,
  decorators: [Story => <div className="pf-story-intensity-slider-preview-card">
        <Story />
      </div>]
}`,...S.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Bitterness",
    value: 6,
    showReference: true,
    intensityLabels: customLabels
  }
}`,...x.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Showcase",
    value: 5
  },
  render: () => <AllValuesShowcase />,
  decorators: [Story => <div className="pf-story-intensity-slider-preview-card">
        <Story />
      </div>]
}`,...R.parameters?.docs?.source}}};const Ye=["Default","None","VeryWeak","Mild","Strong","Maximum","WithoutReference","Disabled","Interactive","MultipleAttributes","CustomLabels","AllValues"];export{R as AllValues,x as CustomLabels,d as Default,b as Disabled,w as Interactive,h as Maximum,y as Mild,S as MultipleAttributes,p as None,f as Strong,v as VeryWeak,g as WithoutReference,Ye as __namedExportsOrder,Pe as default};

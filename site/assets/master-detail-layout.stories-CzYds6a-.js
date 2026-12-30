import{r as n,j as e}from"./iframe-B69oMrzx.js";import{c as C}from"./cn-M6QGW1UD.js";import{S as L}from"./separator-DOgmJ7qS.js";import{B as O}from"./button-D27z88W2.js";import{A as H}from"./arrow-left-BDoLhPbs.js";import{B as I}from"./badge-DFw-jXil.js";import{L as D}from"./label-BKWetdg9.js";import{T as A}from"./textarea-D7D3qcbg.js";import{T as N}from"./text-BUUXDOMN.js";import{S as q}from"./search-field-D02521qh.js";import{L as P}from"./list-item-i6aJB_k0.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./Separator-GxUg_JWR.js";import"./useRenderElement-uvKygCrS.js";import"./loader-circle-BQjRs12D.js";import"./createLucideIcon-Bff3bk32.js";import"./sparkle-D-JcfUYa.js";import"./plus-8SukTSQi.js";import"./sparkles-B3LrtVj7.js";import"./indicator-0tYkSDJy.js";import"./Button-BZqgqhiP.js";import"./useButton-08JcNsG2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BGD7jfQk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./x-Dxv7nZqv.js";import"./useRender-Qc0Dfvpw.js";/* empty css                    */import"./tooltip-wvwIQ0jY.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-Bx6lSdQg.js";import"./ReactStore-A4ypEhQa.js";import"./index-CV5fMyIf.js";import"./index-D94Nps8l.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B_hpkUhN.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-w8fUjcte.js";import"./with-selector-BPxRF2t4.js";import"./FloatingRootStore-DXyprZmF.js";import"./useOpenChangeComplete-DbTTZdbb.js";import"./useAnimationFrame-Co37yyfz.js";import"./useOnMount-BWVFDxbU.js";import"./useTimeout-B20nLTnV.js";import"./useTransitionStatus-D1q0CDS-.js";import"./store-DrVHfd9m.js";import"./useValueAsRef-riDCYBAW.js";import"./useBaseUiId-Bo7VP1IA.js";import"./safePolygon-Btba_pLt.js";import"./useFocus-B_bJ5HqB.js";import"./usePopupHandleStore-ByYxxVIc.js";import"./FloatingPortalLite-DOF1UVy0.js";import"./usePositioner-C0vLmpO8.js";import"./DirectionContext-BjzoifhI.js";import"./index.module-YgkcEnzh.js";import"./search-DlTpzO2_.js";import"./input-Cw0toj_J.js";import"./Input-cg_3FPH_.js";import"./useSetFieldFocused-DwMgINNK.js";import"./useValueChanged-CLMU9x5I.js";import"./chevron-right-CwAIh9st.js";function E({master:a,children:r,detailVisible:t,backLabel:m,onBack:h,detailLabel:i,detailHeader:d,className:S,...p}){const w=n.useRef(null),l=n.useRef(null),o=n.useRef(null),u=n.useRef(null),R=n.useRef(t);return n.useEffect(()=>{R.current!==t&&(R.current=t,(t?o.current:l.current)?.focus({preventScroll:!0}));const y=w.current;if(!y||typeof ResizeObserver>"u")return;const s=new ResizeObserver(()=>{if(!(u.current&&getComputedStyle(u.current).display!=="none"))return;(t?l.current:o.current)?.contains(document.activeElement)&&(t?o.current:l.current)?.focus({preventScroll:!0})});return s.observe(y),()=>s.disconnect()},[t]),e.jsx("div",{className:C("pf-master-detail-layout",S),"data-detail-visible":t,...p,children:e.jsxs("div",{ref:w,className:"pf-master-detail-layout__body",children:[e.jsx("div",{ref:l,className:"pf-master-detail-layout__master",tabIndex:-1,children:a}),e.jsx("div",{className:"pf-master-detail-layout__divider","aria-hidden":"true",children:e.jsx(L,{orientation:"vertical"})}),e.jsxs("section",{ref:o,className:"pf-master-detail-layout__detail","aria-label":i,tabIndex:-1,children:[e.jsx("div",{ref:u,className:"pf-master-detail-layout__back",children:e.jsxs(O,{emphasis:"ghost",onClick:h,children:[e.jsx(H,{"aria-hidden":"true"}),m]})}),d!=null&&e.jsx("div",{className:"pf-master-detail-layout__header",children:d}),e.jsx("div",{className:"pf-master-detail-layout__content",children:r})]})]})})}E.__docgenInfo={description:"A collection with an independently scrolling detail/editor. The host owns selection and draft guards.",methods:[],displayName:"MasterDetailLayout",props:{master:{required:!0,tsType:{name:"ReactNode"},description:"An actual CollectionSidebar or another shared pane with its own width."},children:{required:!1,tsType:{name:"ReactNode"},description:""},detailVisible:{required:!0,tsType:{name:"boolean"},description:"On narrow containers, show detail instead of the collection. Both remain mounted."},backLabel:{required:!0,tsType:{name:"string"},description:""},onBack:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},detailLabel:{required:!1,tsType:{name:"string"},description:""},detailHeader:{required:!1,tsType:{name:"ReactNode"},description:""}}};const{expect:c,userEvent:g,within:T}=__STORYBOOK_MODULE_TEST__,B=["Oat flour","Oat bran","Sunflower oil"];function k({detailVisible:a,longContent:r,title:t,summary:m}){const h=n.useId(),[i,d]=n.useState(B[0]),[S,p]=n.useState(a),[w,l]=n.useState(""),[o,u]=n.useState({});n.useEffect(()=>p(a),[a]);const y=(r?[...B,...Array.from({length:30},(s,f)=>`Ingredient ${f+1}`)]:B).filter(s=>s.toLowerCase().includes(w.trim().toLowerCase()));return e.jsxs(E,{master:e.jsxs("section",{"aria-label":"Ingredients",className:"pf-master-detail-story__collection",children:[e.jsx("div",{className:"pf-master-detail-story__search",children:e.jsx(q,{placeholder:"Search ingredients",delay:0,fullWidth:!0,onSearch:l})}),e.jsxs("div",{className:"pf-master-detail-story__records",children:[y.map(s=>e.jsx(P,{appearance:"rail",label:s,isActive:i===s,onClick:()=>{d(s),p(!0)}},s)),!y.length&&e.jsx(N,{tone:"muted",children:"No ingredients found."})]})]}),detailVisible:S,backLabel:"Back to ingredients",onBack:()=>p(!1),detailLabel:"Ingredient details",detailHeader:e.jsxs(N,{variant:"section-heading",render:e.jsx("h2",{}),children:[t," · ",i]}),children:[m&&e.jsx("div",{children:e.jsxs(I,{variant:"information",children:["Sweetness",e.jsx("span",{className:"pf-master-detail-layout__summary-detail",children:"Target 5"})]})}),e.jsx(D,{htmlFor:h,children:"Notes"}),e.jsx(A,{id:h,value:o[i]??"",onChange:s=>u({...o,[i]:s.target.value})}),r&&Array.from({length:30},(s,f)=>e.jsxs(N,{children:["Review note ",f+1,". The collection and heading stay in place as these details scroll."]},f))]})}const Ze={title:"Design System Package/Layouts/MasterDetailLayout",parameters:{layout:"fullscreen",controls:{include:["detailVisible","longContent","title"]}},args:{detailVisible:!1,longContent:!1,title:"Ingredient details"},argTypes:{detailVisible:{control:"boolean"},longContent:{control:"boolean"},title:{control:"text"}},render:a=>e.jsx("div",{className:"pf-master-detail-story",children:e.jsx(k,{...a})})},b={},_={args:{detailVisible:!0,longContent:!0}},v={args:{detailVisible:!0,summary:!0},play:async({canvasElement:a})=>{const t=T(a).getByText("Target 5");await c(t).toHaveClass("pf-master-detail-layout__summary-detail"),await c(t.parentElement).toHaveTextContent("Sweetness"),await c(t.parentElement).not.toHaveClass("pf-master-detail-layout__summary-detail")}},x={render:a=>e.jsx("div",{className:"pf-master-detail-story pf-master-detail-story--narrow",children:e.jsx(k,{...a})})},j={...x,play:async({canvasElement:a})=>{const r=T(a),t=r.getByRole("textbox",{name:"Search ingredients"});await g.type(t,"oat"),await g.click(r.getByRole("button",{name:"Oat bran"})),await c(r.getByRole("region",{name:"Ingredient details"})).toHaveFocus();const m=r.getByRole("textbox",{name:"Notes"});await g.type(m,"Keep my notes"),await g.click(r.getByRole("button",{name:"Back to ingredients"})),await c(t).toHaveValue("oat"),await g.click(r.getByRole("button",{name:"Oat bran"})),await c(r.getByRole("textbox",{name:"Notes"})).toHaveValue("Keep my notes")}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:"{}",...b.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    detailVisible: true,
    longContent: true
  }
}`,..._.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    detailVisible: true,
    summary: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const detail = canvas.getByText("Target 5");
    await expect(detail).toHaveClass("pf-master-detail-layout__summary-detail");
    await expect(detail.parentElement).toHaveTextContent("Sweetness");
    await expect(detail.parentElement).not.toHaveClass("pf-master-detail-layout__summary-detail");
  }
}`,...v.parameters?.docs?.source},description:{story:"Soften only the supplemental text on dark information pills.",...v.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-master-detail-story pf-master-detail-story--narrow">
      <Example {...args} />
    </div>
}`,...x.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  ...Narrow,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const filter = canvas.getByRole("textbox", {
      name: "Search ingredients"
    });
    await userEvent.type(filter, "oat");
    await userEvent.click(canvas.getByRole("button", {
      name: "Oat bran"
    }));
    await expect(canvas.getByRole("region", {
      name: "Ingredient details"
    })).toHaveFocus();
    const notes = canvas.getByRole("textbox", {
      name: "Notes"
    });
    await userEvent.type(notes, "Keep my notes");
    await userEvent.click(canvas.getByRole("button", {
      name: "Back to ingredients"
    }));
    await expect(filter).toHaveValue("oat");
    await userEvent.click(canvas.getByRole("button", {
      name: "Oat bran"
    }));
    await expect(canvas.getByRole("textbox", {
      name: "Notes"
    })).toHaveValue("Keep my notes");
  }
}`,...j.parameters?.docs?.source}}};const et=["Playground","Anatomy","SummaryPillDetail","Narrow","PreserveDraft"];export{_ as Anatomy,x as Narrow,b as Playground,j as PreserveDraft,v as SummaryPillDetail,et as __namedExportsOrder,Ze as default};

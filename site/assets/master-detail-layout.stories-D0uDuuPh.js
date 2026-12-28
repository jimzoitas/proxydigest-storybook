import{r as n,j as e}from"./iframe-DKlsR6XM.js";import{c as C}from"./cn-M6QGW1UD.js";import{S as L}from"./separator-Y_WY0nNq.js";import{B as O}from"./button-C13Mg8Sw.js";import{A as H}from"./arrow-left-17-Z4o5E.js";import{B as I}from"./badge-BGyalUbG.js";import{L as D}from"./label-B1QeYSxs.js";import{T as A}from"./textarea-BUwIsL3Z.js";import{T as N}from"./text-CVvYl25J.js";import{S as q}from"./search-field-6s-4Wr-g.js";import{L as P}from"./list-item-CdzdM8WK.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./Separator-DQ3I8h8e.js";import"./useRenderElement-CLiMMVEF.js";import"./loader-circle-DXHvHqKA.js";import"./createLucideIcon-DBRTkUs4.js";import"./sparkle-CD3s1-HR.js";import"./plus-BB-xpvGU.js";import"./sparkles-BA7bAgLh.js";import"./indicator-yQPdHgO2.js";import"./Button-jdQXFJnG.js";import"./useButton-BoQA8JIE.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BnKAN8VM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./x-CH3sB2za.js";import"./useRender-C5TRkSna.js";/* empty css                    */import"./tooltip-DyhDXPiv.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BXS_d8xg.js";import"./ReactStore-kZoI-mY9.js";import"./index-GGqXh_l6.js";import"./index-348cnJUU.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B8-hUmJo.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-WpFMeDJC.js";import"./with-selector-ZDleHz2A.js";import"./FloatingRootStore-9Ka4LwmZ.js";import"./useOpenChangeComplete-COoYurnW.js";import"./useAnimationFrame-BrkQX-qO.js";import"./useOnMount-Blrq9ERs.js";import"./useTimeout-DPjM2lmj.js";import"./useTransitionStatus-Ccnanaop.js";import"./store-DIkcYtr-.js";import"./useValueAsRef-C23J5UFp.js";import"./useBaseUiId-JUgFtSut.js";import"./safePolygon-5ZjfpmVA.js";import"./useFocus--EDHH3Xx.js";import"./usePopupHandleStore-BgLJXJEX.js";import"./FloatingPortalLite-CWa64otq.js";import"./usePositioner-Cqb-8d5-.js";import"./DirectionContext-DYvfZaQG.js";import"./index.module-B7NiPG62.js";import"./search-TF-5oO0f.js";import"./input-Croy9fTZ.js";import"./Input-BAF-go3k.js";import"./useSetFieldFocused-BbdpcXJa.js";import"./useValueChanged-DMpA857U.js";import"./chevron-right-CCzBTHRx.js";function E({master:a,children:r,detailVisible:t,backLabel:m,onBack:h,detailLabel:i,detailHeader:d,className:S,...p}){const w=n.useRef(null),l=n.useRef(null),o=n.useRef(null),u=n.useRef(null),R=n.useRef(t);return n.useEffect(()=>{R.current!==t&&(R.current=t,(t?o.current:l.current)?.focus({preventScroll:!0}));const y=w.current;if(!y||typeof ResizeObserver>"u")return;const s=new ResizeObserver(()=>{if(!(u.current&&getComputedStyle(u.current).display!=="none"))return;(t?l.current:o.current)?.contains(document.activeElement)&&(t?o.current:l.current)?.focus({preventScroll:!0})});return s.observe(y),()=>s.disconnect()},[t]),e.jsx("div",{className:C("pf-master-detail-layout",S),"data-detail-visible":t,...p,children:e.jsxs("div",{ref:w,className:"pf-master-detail-layout__body",children:[e.jsx("div",{ref:l,className:"pf-master-detail-layout__master",tabIndex:-1,children:a}),e.jsx("div",{className:"pf-master-detail-layout__divider","aria-hidden":"true",children:e.jsx(L,{orientation:"vertical"})}),e.jsxs("section",{ref:o,className:"pf-master-detail-layout__detail","aria-label":i,tabIndex:-1,children:[e.jsx("div",{ref:u,className:"pf-master-detail-layout__back",children:e.jsxs(O,{emphasis:"ghost",onClick:h,children:[e.jsx(H,{"aria-hidden":"true"}),m]})}),d!=null&&e.jsx("div",{className:"pf-master-detail-layout__header",children:d}),e.jsx("div",{className:"pf-master-detail-layout__content",children:r})]})]})})}E.__docgenInfo={description:"A collection with an independently scrolling detail/editor. The host owns selection and draft guards.",methods:[],displayName:"MasterDetailLayout",props:{master:{required:!0,tsType:{name:"ReactNode"},description:"An actual CollectionSidebar or another shared pane with its own width."},children:{required:!1,tsType:{name:"ReactNode"},description:""},detailVisible:{required:!0,tsType:{name:"boolean"},description:"On narrow containers, show detail instead of the collection. Both remain mounted."},backLabel:{required:!0,tsType:{name:"string"},description:""},onBack:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},detailLabel:{required:!1,tsType:{name:"string"},description:""},detailHeader:{required:!1,tsType:{name:"ReactNode"},description:""}}};const{expect:c,userEvent:g,within:T}=__STORYBOOK_MODULE_TEST__,B=["Oat flour","Oat bran","Sunflower oil"];function k({detailVisible:a,longContent:r,title:t,summary:m}){const h=n.useId(),[i,d]=n.useState(B[0]),[S,p]=n.useState(a),[w,l]=n.useState(""),[o,u]=n.useState({});n.useEffect(()=>p(a),[a]);const y=(r?[...B,...Array.from({length:30},(s,f)=>`Ingredient ${f+1}`)]:B).filter(s=>s.toLowerCase().includes(w.trim().toLowerCase()));return e.jsxs(E,{master:e.jsxs("section",{"aria-label":"Ingredients",className:"pf-master-detail-story__collection",children:[e.jsx("div",{className:"pf-master-detail-story__search",children:e.jsx(q,{placeholder:"Search ingredients",delay:0,fullWidth:!0,onSearch:l})}),e.jsxs("div",{className:"pf-master-detail-story__records",children:[y.map(s=>e.jsx(P,{appearance:"rail",label:s,isActive:i===s,onClick:()=>{d(s),p(!0)}},s)),!y.length&&e.jsx(N,{tone:"muted",children:"No ingredients found."})]})]}),detailVisible:S,backLabel:"Back to ingredients",onBack:()=>p(!1),detailLabel:"Ingredient details",detailHeader:e.jsxs(N,{variant:"section-heading",render:e.jsx("h2",{}),children:[t," · ",i]}),children:[m&&e.jsx("div",{children:e.jsxs(I,{variant:"information",children:["Sweetness",e.jsx("span",{className:"pf-master-detail-layout__summary-detail",children:"Target 5"})]})}),e.jsx(D,{htmlFor:h,children:"Notes"}),e.jsx(A,{id:h,value:o[i]??"",onChange:s=>u({...o,[i]:s.target.value})}),r&&Array.from({length:30},(s,f)=>e.jsxs(N,{children:["Review note ",f+1,". The collection and heading stay in place as these details scroll."]},f))]})}const Ze={title:"Design System Package/Layouts/MasterDetailLayout",parameters:{layout:"fullscreen",controls:{include:["detailVisible","longContent","title"]}},args:{detailVisible:!1,longContent:!1,title:"Ingredient details"},argTypes:{detailVisible:{control:"boolean"},longContent:{control:"boolean"},title:{control:"text"}},render:a=>e.jsx("div",{className:"pf-master-detail-story",children:e.jsx(k,{...a})})},b={},_={args:{detailVisible:!0,longContent:!0}},v={args:{detailVisible:!0,summary:!0},play:async({canvasElement:a})=>{const t=T(a).getByText("Target 5");await c(t).toHaveClass("pf-master-detail-layout__summary-detail"),await c(t.parentElement).toHaveTextContent("Sweetness"),await c(t.parentElement).not.toHaveClass("pf-master-detail-layout__summary-detail")}},x={render:a=>e.jsx("div",{className:"pf-master-detail-story pf-master-detail-story--narrow",children:e.jsx(k,{...a})})},j={...x,play:async({canvasElement:a})=>{const r=T(a),t=r.getByRole("textbox",{name:"Search ingredients"});await g.type(t,"oat"),await g.click(r.getByRole("button",{name:"Oat bran"})),await c(r.getByRole("region",{name:"Ingredient details"})).toHaveFocus();const m=r.getByRole("textbox",{name:"Notes"});await g.type(m,"Keep my notes"),await g.click(r.getByRole("button",{name:"Back to ingredients"})),await c(t).toHaveValue("oat"),await g.click(r.getByRole("button",{name:"Oat bran"})),await c(r.getByRole("textbox",{name:"Notes"})).toHaveValue("Keep my notes")}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:"{}",...b.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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

import{j as e}from"./iframe-xI1j1b_o.js";/* empty css               */import{c as s}from"./cn-M6QGW1UD.js";import{X as C}from"./x-BN_mLjjc.js";import{D}from"./DialogRoot-WNS_rvuN.js";import{f as N,D as f,a as T,b,c as v,d as _,e as L}from"./DialogTrigger-Dg2uHStL.js";import{B as d}from"./button-CjpA2QsC.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-ChcMI6cU.js";import"./ReactStore-B0BLWKip.js";import"./index-DClYGCIA.js";import"./index-q7ieZRKB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bf5OmBST.js";import"./useIsoLayoutEffect--llidEPv.js";import"./useRenderElement-CGWbO3nQ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CKlxDZio.js";import"./with-selector-Cj9_bQIR.js";import"./useOpenInteractionType-fw1fbTgQ.js";import"./useTimeout-CCt-75gP.js";import"./useOnMount-CJnAtO0A.js";import"./useAnimationFrame-Dgu5lIiX.js";import"./useValueAsRef-DPDjY2EL.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-B1draC7u.js";import"./useOpenChangeComplete-GVXJCAxk.js";import"./useTransitionStatus-DCWLHRB3.js";import"./useValueChanged-Dvob7QDw.js";import"./store-B7AVgYML.js";import"./useButton-BR1NpAqu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DNZWnl3d.js";import"./composite-DrRmP47D.js";import"./inertValue-yuipz2q_.js";import"./usePopupHandleStore-D7MSgakH.js";import"./indicator-wNAmBwxH.js";import"./Button-B45jDJ-7.js";import"./loader-circle-YX282nRj.js";const S=D,B=N,x=f;function c({className:r,side:t="right",closeLabel:p,children:j,...y}){return e.jsxs(T,{children:[e.jsx(b,{className:"pf-dialog-overlay"}),e.jsxs(v,{className:s("pf-sheet",r),"data-side":t,initialFocus:!0,...y,children:[e.jsx("div",{className:"pf-overlay-body",children:j}),e.jsxs(f,{className:"pf-sheet-close",children:[e.jsx(C,{className:"pf-overlay-close-icon","aria-hidden":"true"}),e.jsx("span",{className:"pf-overlay-sr-only",children:p})]})]})]})}function m({className:r,...t}){return e.jsx("div",{className:s("pf-alert-header",r),...t})}function h({className:r,...t}){return e.jsx("div",{className:s("pf-dialog-footer",r),...t})}function u({className:r,...t}){return e.jsx(_,{className:s("pf-sheet-title",r),...t})}function g({className:r,...t}){return e.jsx(L,{className:s("pf-dialog-description",r),...t})}c.__docgenInfo={description:"",methods:[],displayName:"SheetContent",props:{className:{required:!1,tsType:{name:"string"},description:""},side:{required:!1,tsType:{name:"union",raw:'"top" | "right" | "bottom" | "left"',elements:[{name:"literal",value:'"top"'},{name:"literal",value:'"right"'},{name:"literal",value:'"bottom"'},{name:"literal",value:'"left"'}]},description:"",defaultValue:{value:'"right"',computed:!1}},closeLabel:{required:!0,tsType:{name:"string"},description:"Accessible name of the X button. Required: the package holds no copy of its own."}}};m.__docgenInfo={description:"",methods:[],displayName:"SheetHeader"};h.__docgenInfo={description:"",methods:[],displayName:"SheetFooter"};u.__docgenInfo={description:"",methods:[],displayName:"SheetTitle",props:{className:{required:!1,tsType:{name:"string"},description:""}}};g.__docgenInfo={description:"",methods:[],displayName:"SheetDescription",props:{className:{required:!1,tsType:{name:"string"},description:""}}};const ye={title:"Design System Package/Sheet",parameters:{layout:"fullscreen",controls:{include:["side","title","description"]}},args:{side:"right",title:"Filters",description:"Narrow the list of recipes."},argTypes:{side:{control:"inline-radio",options:["top","right","bottom","left"]},title:{control:"text"},description:{control:"text"}}},o={render:({side:r,title:t,description:p})=>e.jsxs(S,{defaultOpen:!0,children:[e.jsx(B,{render:e.jsx(d,{emphasis:"secondary"}),children:"Open sheet"}),e.jsxs(c,{side:r,closeLabel:"Close",children:[e.jsxs(m,{children:[e.jsx(u,{children:t}),e.jsx(g,{children:p})]}),e.jsx(h,{children:e.jsx(x,{render:e.jsx(d,{}),children:"Done"})})]})]})},i={...o,args:{side:"top"}},n={...o,args:{side:"bottom"}},a={...o,args:{side:"left"}},l={render:()=>e.jsx(S,{defaultOpen:!0,children:e.jsxs(c,{closeLabel:"Close",children:[e.jsxs(m,{children:[e.jsx(u,{children:"Release notes"}),e.jsx(g,{children:"Scroll to read everything."})]}),Array.from({length:30},(r,t)=>e.jsxs("p",{children:["Item ",t+1,". Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore."]},t)),e.jsx(h,{children:e.jsx(x,{render:e.jsx(d,{}),children:"Close"})})]})})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: ({
    side,
    title,
    description
  }) => <Sheet defaultOpen>
      <SheetTrigger render={<Button emphasis="secondary" />}>
        Open sheet
      </SheetTrigger>
      <SheetContent side={side} closeLabel="Close">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose render={<Button />}>Done</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  ...Playground,
  args: {
    side: "top"
  }
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  ...Playground,
  args: {
    side: "bottom"
  }
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  ...Playground,
  args: {
    side: "left"
  }
}`,...a.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Sheet defaultOpen>
      <SheetContent closeLabel="Close">
        <SheetHeader>
          <SheetTitle>Release notes</SheetTitle>
          <SheetDescription>Scroll to read everything.</SheetDescription>
        </SheetHeader>
        {Array.from({
        length: 30
      }, (_, i) => <p key={i}>
            Item {i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing
            elit, sed do eiusmod tempor incididunt ut labore.
          </p>)}
        <SheetFooter>
          <SheetClose render={<Button />}>Close</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
}`,...l.parameters?.docs?.source}}};const Ce=["Playground","Top","Bottom","Left","LongContent"];export{n as Bottom,a as Left,l as LongContent,o as Playground,i as Top,Ce as __namedExportsOrder,ye as default};

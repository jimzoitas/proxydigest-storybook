import{j as e}from"./iframe-Drn7hyHy.js";/* empty css               */import{c as s}from"./cn-M6QGW1UD.js";import{X as C}from"./x-DrQDScSi.js";import{D}from"./DialogRoot-Dni5k7Wb.js";import{f as N,c as f,D as T,a as b,b as v,d as _,e as L}from"./DialogTrigger-CcseAptr.js";import{B as d}from"./button-B-TSfecv.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-pBB3pTSO.js";import"./ReactStore-C9CS-M-B.js";import"./index-B5tH0gcg.js";import"./index-DnZfYlZZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C2xs1faM.js";import"./useIsoLayoutEffect-BxfORxBT.js";import"./useRenderElement-Bg0k3Fo8.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DWSxy1h6.js";import"./with-selector--Ab7C_OP.js";import"./useOpenInteractionType-CkuY8Etk.js";import"./useTimeout-DllDLusv.js";import"./useOnMount-B0erdX5F.js";import"./useAnimationFrame-DjvwBZtr.js";import"./useValueAsRef-BeL2Wele.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DL_sGpmT.js";import"./useOpenChangeComplete-DX24TP8j.js";import"./useTransitionStatus-eNBFq3yi.js";import"./useValueChanged-CGqJW5GD.js";import"./store-NsX_HItp.js";import"./useButton-DlXV7hyX.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BsoioPR9.js";import"./composite-DrRmP47D.js";import"./inertValue-B_C88sW4.js";import"./usePopupHandleStore-DAlqlCQl.js";import"./indicator-D4pyetcl.js";import"./Button-BMkS5wRI.js";import"./loader-circle-BqnJySvv.js";const S=D,B=N,x=f;function c({className:r,side:t="right",closeLabel:p,children:j,...y}){return e.jsxs(T,{children:[e.jsx(b,{className:"pf-dialog-overlay"}),e.jsxs(v,{className:s("pf-sheet",r),"data-side":t,initialFocus:!0,...y,children:[e.jsx("div",{className:"pf-overlay-body",children:j}),e.jsxs(f,{className:"pf-sheet-close",children:[e.jsx(C,{className:"pf-overlay-close-icon","aria-hidden":"true"}),e.jsx("span",{className:"pf-overlay-sr-only",children:p})]})]})]})}function m({className:r,...t}){return e.jsx("div",{className:s("pf-alert-header",r),...t})}function h({className:r,...t}){return e.jsx("div",{className:s("pf-dialog-footer",r),...t})}function u({className:r,...t}){return e.jsx(_,{className:s("pf-sheet-title",r),...t})}function g({className:r,...t}){return e.jsx(L,{className:s("pf-dialog-description",r),...t})}c.__docgenInfo={description:"",methods:[],displayName:"SheetContent",props:{className:{required:!1,tsType:{name:"string"},description:""},side:{required:!1,tsType:{name:"union",raw:'"top" | "right" | "bottom" | "left"',elements:[{name:"literal",value:'"top"'},{name:"literal",value:'"right"'},{name:"literal",value:'"bottom"'},{name:"literal",value:'"left"'}]},description:"",defaultValue:{value:'"right"',computed:!1}},closeLabel:{required:!0,tsType:{name:"string"},description:"Accessible name of the X button. Required: the package holds no copy of its own."}}};m.__docgenInfo={description:"",methods:[],displayName:"SheetHeader"};h.__docgenInfo={description:"",methods:[],displayName:"SheetFooter"};u.__docgenInfo={description:"",methods:[],displayName:"SheetTitle",props:{className:{required:!1,tsType:{name:"string"},description:""}}};g.__docgenInfo={description:"",methods:[],displayName:"SheetDescription",props:{className:{required:!1,tsType:{name:"string"},description:""}}};const ye={title:"Design System Package/Sheet",parameters:{layout:"fullscreen",controls:{include:["side","title","description"]}},args:{side:"right",title:"Filters",description:"Narrow the list of recipes."},argTypes:{side:{control:"inline-radio",options:["top","right","bottom","left"]},title:{control:"text"},description:{control:"text"}}},o={render:({side:r,title:t,description:p})=>e.jsxs(S,{defaultOpen:!0,children:[e.jsx(B,{render:e.jsx(d,{emphasis:"secondary"}),children:"Open sheet"}),e.jsxs(c,{side:r,closeLabel:"Close",children:[e.jsxs(m,{children:[e.jsx(u,{children:t}),e.jsx(g,{children:p})]}),e.jsx(h,{children:e.jsx(x,{render:e.jsx(d,{}),children:"Done"})})]})]})},i={...o,args:{side:"top"}},n={...o,args:{side:"bottom"}},a={...o,args:{side:"left"}},l={render:()=>e.jsx(S,{defaultOpen:!0,children:e.jsxs(c,{closeLabel:"Close",children:[e.jsxs(m,{children:[e.jsx(u,{children:"Release notes"}),e.jsx(g,{children:"Scroll to read everything."})]}),Array.from({length:30},(r,t)=>e.jsxs("p",{children:["Item ",t+1,". Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore."]},t)),e.jsx(h,{children:e.jsx(x,{render:e.jsx(d,{}),children:"Close"})})]})})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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

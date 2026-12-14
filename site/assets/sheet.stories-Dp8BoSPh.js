import{j as e}from"./iframe-i6MhiFmr.js";import{S as d,a as x,b as m,c as l,d as c,e as h,f as S,g as u}from"./sheet-DP4sX4LS.js";import{B as a}from"./button-D_gPABzV.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-CCNNFnel.js";import"./createLucideIcon-B0jLMITO.js";import"./DialogRoot-D4vOtnvi.js";import"./ReactStore-n0eYyWf3.js";import"./index-BAMbBy-A.js";import"./index-C-_TaBGm.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-SzwBIZPd.js";import"./useIsoLayoutEffect-qt-2j0HM.js";import"./useRenderElement-DEUxJ01l.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BofqVeyE.js";import"./with-selector-CUMX5_9m.js";import"./DialogTrigger-BRJpmAGD.js";import"./useOpenInteractionType-D5Ip4UbL.js";import"./useTimeout-COJ1QIy3.js";import"./useOnMount-B3WsoRBk.js";import"./useAnimationFrame-BbYp5k4A.js";import"./useValueAsRef-BWz2dVya.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CwOAcSS5.js";import"./useOpenChangeComplete-DODbWNlg.js";import"./useTransitionStatus-BNVEEc9Q.js";import"./useValueChanged-C9B2t9SU.js";import"./store-D7AvrXKW.js";import"./useButton-I8cm330z.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CQxdFwWv.js";import"./composite-DrRmP47D.js";import"./inertValue-B9C81SgQ.js";import"./usePopupHandleStore-CNF1s_tK.js";import"./indicator-DizhcI84.js";import"./Button-BefzQ3lt.js";import"./loader-circle-CXdxXfFv.js";const de={title:"Design System Package/Sheet",parameters:{layout:"fullscreen",controls:{include:["side","title","description"]}},args:{side:"right",title:"Filters",description:"Narrow the list of recipes."},argTypes:{side:{control:"inline-radio",options:["top","right","bottom","left"]},title:{control:"text"},description:{control:"text"}}},t={render:({side:p,title:r,description:g})=>e.jsxs(d,{defaultOpen:!0,children:[e.jsx(x,{render:e.jsx(a,{emphasis:"secondary"}),children:"Open sheet"}),e.jsxs(m,{side:p,closeLabel:"Close",children:[e.jsxs(l,{children:[e.jsx(c,{children:r}),e.jsx(h,{children:g})]}),e.jsx(S,{children:e.jsx(u,{render:e.jsx(a,{}),children:"Done"})})]})]})},o={...t,args:{side:"top"}},s={...t,args:{side:"bottom"}},n={...t,args:{side:"left"}},i={render:()=>e.jsx(d,{defaultOpen:!0,children:e.jsxs(m,{closeLabel:"Close",children:[e.jsxs(l,{children:[e.jsx(c,{children:"Release notes"}),e.jsx(h,{children:"Scroll to read everything."})]}),Array.from({length:30},(p,r)=>e.jsxs("p",{children:["Item ",r+1,". Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore."]},r)),e.jsx(S,{children:e.jsx(u,{render:e.jsx(a,{}),children:"Close"})})]})})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  ...Playground,
  args: {
    side: "top"
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  ...Playground,
  args: {
    side: "bottom"
  }
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  ...Playground,
  args: {
    side: "left"
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};const me=["Playground","Top","Bottom","Left","LongContent"];export{s as Bottom,n as Left,i as LongContent,t as Playground,o as Top,me as __namedExportsOrder,de as default};

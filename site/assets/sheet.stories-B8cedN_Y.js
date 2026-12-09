import{j as e}from"./iframe-B7ew1KqZ.js";import{S as d,a as x,b as m,c as l,d as c,e as h,f as S,g as u}from"./sheet-DOdCM5kE.js";import{B as a}from"./button-CU1dxtCe.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-DEYPxoLz.js";import"./createLucideIcon-Ba4d2DuS.js";import"./DialogRoot-BfjMFUsf.js";import"./ReactStore-DpYD4_ve.js";import"./index-CC7gbseE.js";import"./index-BzsjNb5y.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CIvHH7Kc.js";import"./useIsoLayoutEffect-DJwqI4J5.js";import"./useRenderElement-D2uyA3TO.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-Cn1KG03w.js";import"./with-selector-C3QkLdGR.js";import"./DialogTrigger-BMx28abR.js";import"./useOpenInteractionType-CvcVO_jK.js";import"./useTimeout-CfWdj98v.js";import"./useOnMount-DaL8K-Z9.js";import"./useAnimationFrame-BEuQZfdZ.js";import"./useValueAsRef-BQwSWYzE.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-Cs2LH6li.js";import"./useOpenChangeComplete-KpC2y6E3.js";import"./useTransitionStatus-D0ou-Zz-.js";import"./useValueChanged-D1_4qTeX.js";import"./store-CSM1eWxG.js";import"./useButton-pCuP0jwg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-iw4CRLs5.js";import"./composite-DrRmP47D.js";import"./inertValue-D66w4CZ3.js";import"./usePopupHandleStore-BiU2DMko.js";import"./indicator-D6GeKB19.js";import"./Button-D7DQeYuA.js";import"./loader-circle-BWG3lhAo.js";const de={title:"Design System Package/Sheet",parameters:{layout:"fullscreen",controls:{include:["side","title","description"]}},args:{side:"right",title:"Filters",description:"Narrow the list of recipes."},argTypes:{side:{control:"inline-radio",options:["top","right","bottom","left"]},title:{control:"text"},description:{control:"text"}}},t={render:({side:p,title:r,description:g})=>e.jsxs(d,{defaultOpen:!0,children:[e.jsx(x,{render:e.jsx(a,{emphasis:"secondary"}),children:"Open sheet"}),e.jsxs(m,{side:p,closeLabel:"Close",children:[e.jsxs(l,{children:[e.jsx(c,{children:r}),e.jsx(h,{children:g})]}),e.jsx(S,{children:e.jsx(u,{render:e.jsx(a,{}),children:"Done"})})]})]})},o={...t,args:{side:"top"}},s={...t,args:{side:"bottom"}},n={...t,args:{side:"left"}},i={render:()=>e.jsx(d,{defaultOpen:!0,children:e.jsxs(m,{closeLabel:"Close",children:[e.jsxs(l,{children:[e.jsx(c,{children:"Release notes"}),e.jsx(h,{children:"Scroll to read everything."})]}),Array.from({length:30},(p,r)=>e.jsxs("p",{children:["Item ",r+1,". Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore."]},r)),e.jsx(S,{children:e.jsx(u,{render:e.jsx(a,{}),children:"Close"})})]})})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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

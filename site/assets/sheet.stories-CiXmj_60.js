import{j as e}from"./iframe-DQpqE2pS.js";import{a as d,b as x,c as m,d as l,e as c,f as h,g as S,h as u}from"./sheet-8xW1DibX.js";import{B as a}from"./button-CLdYKKCM.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-tPAbNted.js";import"./createLucideIcon-DDxnNHRJ.js";import"./DialogRoot-DCrDB-qE.js";import"./ReactStore-eQDRcgU1.js";import"./index-274SXzC4.js";import"./index-BuxRfbHs.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BgEWQaqm.js";import"./useIsoLayoutEffect-D-e6sDfw.js";import"./useRenderElement-HJJlASpx.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CnKBI8rt.js";import"./with-selector-B4oTYoCS.js";import"./DialogTrigger-Dp1rU3Cf.js";import"./useOpenInteractionType-D45EnSKN.js";import"./useTimeout-Ds-KvK0t.js";import"./useOnMount-C1dheb-X.js";import"./useAnimationFrame-93VAhs9T.js";import"./useValueAsRef-ByjLnbNl.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-D3P0DKFN.js";import"./useOpenChangeComplete-Dm6076-A.js";import"./useTransitionStatus-8RXFzGdB.js";import"./useValueChanged-CMmeT5W5.js";import"./store-CZWxX8Zw.js";import"./useButton-Cp-qhn6C.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-ClTkTujT.js";import"./composite-DrRmP47D.js";import"./inertValue-CrfpI9rZ.js";import"./usePopupHandleStore-D6OJ0KW8.js";import"./indicator-BJBw6UcX.js";import"./Button-C0cnLiXy.js";import"./loader-circle-CBVNzx4Y.js";const de={title:"Design System Package/Sheet",parameters:{layout:"fullscreen",controls:{include:["side","title","description"]}},args:{side:"right",title:"Filters",description:"Narrow the list of recipes."},argTypes:{side:{control:"inline-radio",options:["top","right","bottom","left"]},title:{control:"text"},description:{control:"text"}}},t={render:({side:p,title:r,description:g})=>e.jsxs(d,{defaultOpen:!0,children:[e.jsx(x,{render:e.jsx(a,{emphasis:"secondary"}),children:"Open sheet"}),e.jsxs(m,{side:p,closeLabel:"Close",children:[e.jsxs(l,{children:[e.jsx(c,{children:r}),e.jsx(h,{children:g})]}),e.jsx(S,{children:e.jsx(u,{render:e.jsx(a,{}),children:"Done"})})]})]})},o={...t,args:{side:"top"}},s={...t,args:{side:"bottom"}},n={...t,args:{side:"left"}},i={render:()=>e.jsx(d,{defaultOpen:!0,children:e.jsxs(m,{closeLabel:"Close",children:[e.jsxs(l,{children:[e.jsx(c,{children:"Release notes"}),e.jsx(h,{children:"Scroll to read everything."})]}),Array.from({length:30},(p,r)=>e.jsxs("p",{children:["Item ",r+1,". Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore."]},r)),e.jsx(S,{children:e.jsx(u,{render:e.jsx(a,{}),children:"Close"})})]})})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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

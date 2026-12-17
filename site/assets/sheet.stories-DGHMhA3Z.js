import{j as e}from"./iframe-Blf-cEp-.js";import{a as h,b as y,c as m,d as u,e as S,f as g,S as f,g as p,h as b}from"./sheet-C_ra-5YH.js";import{B as n}from"./button-B_iYCy2Y.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-BYEDN4yQ.js";import"./createLucideIcon-5dgP6OuR.js";import"./DialogRoot-oB9Rjn4y.js";import"./ReactStore-XSHAMq9d.js";import"./index-JBymQhh4.js";import"./index-DqamgHyc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CR61N-gO.js";import"./useIsoLayoutEffect-CwJrE09h.js";import"./useRenderElement-CQd3PZbv.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BOHIkS-p.js";import"./with-selector-bf6RWJFN.js";import"./DialogTrigger-B5GMTNQn.js";import"./useOpenInteractionType-NQ3p7KY2.js";import"./useTimeout-Cwm6XW9G.js";import"./useOnMount-C5xyuiY5.js";import"./useAnimationFrame-q9AP3YRu.js";import"./useValueAsRef-DJk93XNf.js";import"./FloatingRootStore-DRphEEWf.js";import"./useOpenChangeComplete-BGYdVCkW.js";import"./useTransitionStatus-AkBvtA2m.js";import"./useValueChanged-C1qhQNW9.js";import"./store-ugduJlKs.js";import"./useButton-CCJSIU5B.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BaWnTrzW.js";import"./composite-DrRmP47D.js";import"./inertValue-Su958yIv.js";import"./usePopupHandleStore-yJLk-NZ7.js";import"./indicator-CchtkN1i.js";import"./Button-DXZzjlQI.js";import"./loader-circle-Ci7V4FIY.js";const he={title:"Design System Package/Sheet",parameters:{layout:"fullscreen",controls:{include:["side","layout","title","description"]}},args:{side:"right",layout:"default",title:"Filters",description:"Narrow the list of recipes."},argTypes:{side:{control:"inline-radio",options:["top","right","bottom","left"]},title:{control:"text"},layout:{control:"inline-radio",options:["default","sectioned"]},description:{control:"text"}}},r={render:({side:o,layout:t,title:c,description:x})=>e.jsxs(h,{defaultOpen:!0,children:[e.jsx(y,{render:e.jsx(n,{emphasis:"secondary"}),children:"Open sheet"}),e.jsxs(m,{side:o,layout:t,closeLabel:"Close",children:[e.jsxs(u,{children:[e.jsx(S,{children:c}),e.jsx(g,{children:x})]}),t==="sectioned"?e.jsxs(f,{children:[e.jsx("p",{children:"Check the highlighted fields before exporting the label."}),e.jsx(p,{render:e.jsx(n,{size:"small"}),children:"Done"})]}):e.jsx(b,{children:e.jsx(p,{render:e.jsx(n,{}),children:"Done"})})]})]})},i={...r,args:{side:"top"}},a={...r,args:{side:"bottom"}},l={...r,args:{side:"left"}},d={render:()=>e.jsx(h,{defaultOpen:!0,children:e.jsxs(m,{closeLabel:"Close",children:[e.jsxs(u,{children:[e.jsx(S,{children:"Release notes"}),e.jsx(g,{children:"Scroll to read everything."})]}),Array.from({length:30},(o,t)=>e.jsxs("p",{children:["Item ",t+1,". Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore."]},t)),e.jsx(b,{children:e.jsx(p,{render:e.jsx(n,{}),children:"Close"})})]})})},s={args:{title:"Label issues",description:"Butternut squash soup with roasted garlic and thyme"},parameters:{controls:{include:["side","title","description"]}},render:({side:o,title:t,description:c})=>e.jsxs(h,{defaultOpen:!0,children:[e.jsx(y,{render:e.jsx(n,{emphasis:"secondary"}),children:"Review issues"}),e.jsxs(m,{side:o,layout:"sectioned",closeLabel:"Close label issues",children:[e.jsxs(u,{children:[e.jsx(S,{children:t}),e.jsx(g,{children:c})]}),e.jsx(f,{tabIndex:0,role:"region","aria-label":"Missing measurements",children:Array.from({length:24},(x,j)=>e.jsxs("p",{children:["Batch ",j+1," needs a measured serving weight."]},j))})]})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: ({
    side,
    layout,
    title,
    description
  }) => <Sheet defaultOpen>
      <SheetTrigger render={<Button emphasis="secondary" />}>
        Open sheet
      </SheetTrigger>
      <SheetContent side={side} layout={layout} closeLabel="Close">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        {layout === "sectioned" ? <SideSheetPaneInset>
            <p>Check the highlighted fields before exporting the label.</p>
            <SheetClose render={<Button size="small" />}>Done</SheetClose>
          </SideSheetPaneInset> : <SheetFooter>
            <SheetClose render={<Button />}>Done</SheetClose>
          </SheetFooter>}
      </SheetContent>
    </Sheet>
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  ...Playground,
  args: {
    side: "top"
  }
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  ...Playground,
  args: {
    side: "bottom"
  }
}`,...a.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  ...Playground,
  args: {
    side: "left"
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Label issues",
    description: "Butternut squash soup with roasted garlic and thyme"
  },
  parameters: {
    controls: {
      include: ["side", "title", "description"]
    }
  },
  render: ({
    side,
    title,
    description
  }) => <Sheet defaultOpen>
      <SheetTrigger render={<Button emphasis="secondary" />}>
        Review issues
      </SheetTrigger>
      <SheetContent side={side} layout="sectioned" closeLabel="Close label issues">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        <SideSheetPaneInset tabIndex={0} role="region" aria-label="Missing measurements">
          {Array.from({
          length: 24
        }, (_, i) => <p key={i}>Batch {i + 1} needs a measured serving weight.</p>)}
        </SideSheetPaneInset>
      </SheetContent>
    </Sheet>
}`,...s.parameters?.docs?.source},description:{story:"The title, description and close button stay visible while the list scrolls.",...s.parameters?.docs?.description}}};const me=["Playground","Top","Bottom","Left","LongContent","Sectioned"];export{a as Bottom,l as Left,d as LongContent,r as Playground,s as Sectioned,i as Top,me as __namedExportsOrder,he as default};

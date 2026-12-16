import{j as r}from"./iframe-IrDTGiWi.js";import{T as n,c as m,a as d,b as l}from"./tooltip-BTuw-6Xu.js";import{B as c}from"./button-CeyALXJN.js";import"./preload-helper-PPVm8Dsz.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./TooltipProvider-BUjVtlIx.js";import"./ReactStore-DYGbkr1B.js";import"./index-CS9r_v_1.js";import"./index-D6et2Ewu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-bZI5Q683.js";import"./useIsoLayoutEffect-AihMj8VP.js";import"./useRenderElement-CPCQbTbF.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DK07hTNQ.js";import"./with-selector-BAjighfD.js";import"./FloatingRootStore-BBL8cxwe.js";import"./useOpenChangeComplete-Bh1BeCL1.js";import"./useAnimationFrame-DMVsKf-k.js";import"./useOnMount-Dflp9aT-.js";import"./useTimeout-BgI6cLjt.js";import"./useTransitionStatus-BW4SZMFc.js";import"./store-C1iqk8lW.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CX8Ga49Y.js";import"./useBaseUiId-BFHsJs3M.js";import"./safePolygon-znpFOq1d.js";import"./useFocus-ChT9OXDI.js";import"./usePopupHandleStore-DnbHAuSM.js";import"./FloatingPortalLite-BJiu6RnC.js";import"./usePositioner-DywVRy8_.js";import"./DirectionContext-C60_knaI.js";import"./indicator-DMFvx-2A.js";import"./Button-BWLdQl3K.js";import"./useButton-CXhKe4zg.js";import"./loader-circle-B-5C-GSg.js";import"./createLucideIcon-CDeiKUBa.js";const ar={title:"Design System Package/Tooltip",component:n,parameters:{layout:"fullscreen",controls:{include:["side","align","delay"]}},args:{side:"top",align:"center"},argTypes:{side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},delay:{control:"number"}},render:o=>r.jsx(y,{...o})},s={},a={args:{open:!0}},t={args:{open:!0,nearEdge:!0,side:"right"}},i={parameters:{controls:{include:["delay"]}},render:({delay:o})=>r.jsx("div",{className:"pf-tooltip-story-frame",children:r.jsx(m,{delay:o,children:["Bold","Italic","Underline","Link"].map(e=>r.jsxs(n,{children:[r.jsx(d,{render:r.jsx(c,{emphasis:"secondary"}),children:e}),r.jsx(l,{children:`Format as ${e.toLowerCase()}`})]},e))})})};function y({side:o,align:e,delay:g,open:p,nearEdge:u}){return r.jsx("div",{className:"pf-tooltip-story-frame","data-near-edge":u||void 0,children:r.jsx(m,{delay:g,children:r.jsxs(n,{defaultOpen:p,children:[r.jsx(d,{render:r.jsx(c,{emphasis:"secondary"}),children:"Details"}),r.jsx(l,{side:o,align:e,children:"Keyboard and pointer description"})]},String(p))})})}s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    nearEdge: true,
    side: "right"
  }
}`,...t.parameters?.docs?.source},description:{story:"Trigger in the bottom-right corner: the tooltip flips below or beside it and shifts to stay on screen.",...t.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ["delay"]
    }
  },
  render: ({
    delay
  }) => <div className="pf-tooltip-story-frame">
      <TooltipProvider delay={delay}>
        {["Bold", "Italic", "Underline", "Link"].map(label => <Tooltip key={label}>
            <TooltipTrigger render={<Button emphasis="secondary" />}>
              {label}
            </TooltipTrigger>
            <TooltipContent>{\`Format as \${label.toLowerCase()}\`}</TooltipContent>
          </Tooltip>)}
      </TooltipProvider>
    </div>
}`,...i.parameters?.docs?.source},description:{story:`A delay group: the first tooltip waits for the delay, then moving to a neighbour opens its
tooltip straight away. Hover across the toolbar to try it.`,...i.parameters?.docs?.description}}};const nr=["Playground","Open","NearScreenEdge","DelayGroup"];export{i as DelayGroup,t as NearScreenEdge,a as Open,s as Playground,nr as __namedExportsOrder,ar as default};

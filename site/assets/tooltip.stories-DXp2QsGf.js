import{j as r}from"./iframe-CiOPTJ9N.js";import{T as p,c as d,a as l,b as m}from"./tooltip-Bwx9LwhM.js";import{B as c}from"./button-Bx0-l0vO.js";import"./preload-helper-PPVm8Dsz.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./TooltipProvider-5efiVTpq.js";import"./ReactStore-OqrsHnO9.js";import"./index-B6PlyuTu.js";import"./index-C_lpPNCz.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-OgvL0qy-.js";import"./useIsoLayoutEffect-CI2ppurR.js";import"./useRenderElement-4ppdMBZS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-QmTP_9Kj.js";import"./with-selector-Byv5YUP5.js";import"./FloatingRootStore-YRIqWl-c.js";import"./useOpenChangeComplete-m3Xc4xOa.js";import"./useAnimationFrame-D7SiRsDd.js";import"./useOnMount-Bb0TY2a1.js";import"./useTimeout-mjuLVLGk.js";import"./useTransitionStatus-i8vROly5.js";import"./store-BjRqyxrY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BALTNBwG.js";import"./useBaseUiId-DdAjsaWa.js";import"./safePolygon-5cTcYmxi.js";import"./useFocus-kzquajmM.js";import"./usePopupHandleStore-DDA5toM2.js";import"./FloatingPortalLite-Dr3VmTUE.js";import"./usePositioner-DpMNeaQg.js";import"./DirectionContext-36r8GnfH.js";import"./indicator-Cm3OrXSF.js";import"./Button-BAESSxxJ.js";import"./useButton-xb0H-oM_.js";import"./loader-circle-CrL7M-s4.js";import"./createLucideIcon-ojCb-Uvu.js";const nr={title:"Design System Package/Tooltip",component:p,parameters:{layout:"fullscreen",controls:{include:["side","align","delay"]}},args:{side:"top",align:"center"},argTypes:{side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},delay:{control:"number"}},render:o=>r.jsx(y,{...o})},a={},n={args:{open:!0}},t={args:{open:!0,nearEdge:!0,side:"right"}},i={parameters:{controls:{include:["delay"]}},render:({delay:o})=>r.jsx("div",{className:"pf-tooltip-story-frame",children:r.jsx(d,{delay:o,children:["Bold","Italic","Underline","Link"].map(e=>r.jsxs(p,{children:[r.jsx(l,{render:r.jsx(c,{emphasis:"secondary"}),children:e}),r.jsx(m,{children:`Format as ${e.toLowerCase()}`})]},e))})})};function y({side:o,align:e,delay:g,open:u,nearEdge:h}){return r.jsx("div",{className:"pf-tooltip-story-frame","data-near-edge":h||void 0,children:r.jsx(d,{delay:g,children:r.jsxs(p,{defaultOpen:u,children:[r.jsx(l,{render:r.jsx(c,{emphasis:"secondary"}),children:"Details"}),r.jsx(m,{side:o,align:e,children:"Keyboard and pointer description"})]},String(u))})})}const s={render:()=>r.jsx(d,{children:r.jsxs(p,{children:[r.jsx(l,{render:r.jsx(c,{emphasis:"secondary"}),children:"Oats · 42.5%"}),r.jsx(m,{variant:"card",children:r.jsx("div",{className:"pf-tooltip-story-summary",children:"Oats contribute 4.25 g of the 10 g total."})})]})})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
tooltip straight away. Hover across the toolbar to try it.`,...i.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button emphasis="secondary" />}>
          Oats · 42.5%
        </TooltipTrigger>
        <TooltipContent variant="card">
          <div className="pf-tooltip-story-summary">
            Oats contribute 4.25 g of the 10 g total.
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
}`,...s.parameters?.docs?.source},description:{story:"Read-only chart details, with the popup bounded by the available space.",...s.parameters?.docs?.description}}};const pr=["Playground","Open","NearScreenEdge","DelayGroup","ChartSummary"];export{s as ChartSummary,i as DelayGroup,t as NearScreenEdge,n as Open,a as Playground,pr as __namedExportsOrder,nr as default};

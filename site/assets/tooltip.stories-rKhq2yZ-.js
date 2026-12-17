import{j as r}from"./iframe-C4V9yRnO.js";import{T as n,c as m,a as d,b as l}from"./tooltip-BRmHv5GD.js";import{B as c}from"./button-ClOMee8c.js";import"./preload-helper-PPVm8Dsz.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./TooltipProvider-u40Ki0PR.js";import"./ReactStore-Dzi2Supb.js";import"./index-CFIP3LCa.js";import"./index-Cx6cGbhr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BkO3B60O.js";import"./useIsoLayoutEffect-B28sS3cI.js";import"./useRenderElement-FEQBGL5D.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-52KSVElc.js";import"./with-selector-XGnYtpro.js";import"./FloatingRootStore-JnUW8WPs.js";import"./useOpenChangeComplete-BeQb96bu.js";import"./useAnimationFrame-o2qo8exw.js";import"./useOnMount-DvDvUKAs.js";import"./useTimeout-2Dq8fKRL.js";import"./useTransitionStatus-DTQV8O5s.js";import"./store-Dzn1r6Cz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-GnOBNLFW.js";import"./useBaseUiId-Dezkdn4m.js";import"./safePolygon-CeRbI8po.js";import"./useFocus-nX8G6yHI.js";import"./usePopupHandleStore-9j5dnaMP.js";import"./FloatingPortalLite-7vfjWydI.js";import"./usePositioner-BZg9rt6R.js";import"./DirectionContext-BfpfRhh6.js";import"./indicator-BfkdoDtv.js";import"./Button-B7PYrla4.js";import"./useButton-f5UCe-Ac.js";import"./loader-circle-DzBu7xcs.js";import"./createLucideIcon-DZwQi5_d.js";const ar={title:"Design System Package/Tooltip",component:n,parameters:{layout:"fullscreen",controls:{include:["side","align","delay"]}},args:{side:"top",align:"center"},argTypes:{side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},delay:{control:"number"}},render:o=>r.jsx(y,{...o})},s={},a={args:{open:!0}},t={args:{open:!0,nearEdge:!0,side:"right"}},i={parameters:{controls:{include:["delay"]}},render:({delay:o})=>r.jsx("div",{className:"pf-tooltip-story-frame",children:r.jsx(m,{delay:o,children:["Bold","Italic","Underline","Link"].map(e=>r.jsxs(n,{children:[r.jsx(d,{render:r.jsx(c,{emphasis:"secondary"}),children:e}),r.jsx(l,{children:`Format as ${e.toLowerCase()}`})]},e))})})};function y({side:o,align:e,delay:g,open:p,nearEdge:u}){return r.jsx("div",{className:"pf-tooltip-story-frame","data-near-edge":u||void 0,children:r.jsx(m,{delay:g,children:r.jsxs(n,{defaultOpen:p,children:[r.jsx(d,{render:r.jsx(c,{emphasis:"secondary"}),children:"Details"}),r.jsx(l,{side:o,align:e,children:"Keyboard and pointer description"})]},String(p))})})}s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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

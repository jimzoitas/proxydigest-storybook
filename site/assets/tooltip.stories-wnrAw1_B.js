import{j as r}from"./iframe-DjsGA563.js";import{T as n,c as m,a as d,b as l}from"./tooltip--ia1LwnA.js";import{B as c}from"./button-DYGzYgI9.js";import"./preload-helper-PPVm8Dsz.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./TooltipProvider-DEV1e4xh.js";import"./ReactStore-BxmY4qQb.js";import"./index-BfQ_kvhK.js";import"./index-DXwroJVp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-ClmrBGL2.js";import"./useIsoLayoutEffect-Bw1BmBn_.js";import"./useRenderElement-CdVmce1l.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-smNzADwW.js";import"./with-selector-DC61pNhE.js";import"./FloatingRootStore-BH8tezP-.js";import"./useOpenChangeComplete-BcRulpTu.js";import"./useAnimationFrame-DvfagH1N.js";import"./useOnMount-C-5MPYQ6.js";import"./useTimeout-DK4S4qgE.js";import"./useTransitionStatus-VcGj0kkd.js";import"./store-CXPUS8cP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Bf0fLaIa.js";import"./useBaseUiId-B-ujyHsJ.js";import"./safePolygon-CO9FMkzk.js";import"./useFocus-CL9ISaKA.js";import"./usePopupHandleStore-CwwDrsgO.js";import"./FloatingPortalLite-DC2eQ8Nh.js";import"./usePositioner-DIqv0QMo.js";import"./DirectionContext-BErQ_L8M.js";import"./indicator-DyPkPTgN.js";import"./Button-L2rSOt-M.js";import"./useButton-BT7KrKch.js";import"./loader-circle-DHnbHyvS.js";import"./createLucideIcon-Z8D7NMCU.js";const ar={title:"Design System Package/Tooltip",component:n,parameters:{layout:"fullscreen",controls:{include:["side","align","delay"]}},args:{side:"top",align:"center"},argTypes:{side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},delay:{control:"number"}},render:o=>r.jsx(y,{...o})},s={},a={args:{open:!0}},t={args:{open:!0,nearEdge:!0,side:"right"}},i={parameters:{controls:{include:["delay"]}},render:({delay:o})=>r.jsx("div",{className:"pf-tooltip-story-frame",children:r.jsx(m,{delay:o,children:["Bold","Italic","Underline","Link"].map(e=>r.jsxs(n,{children:[r.jsx(d,{render:r.jsx(c,{emphasis:"secondary"}),children:e}),r.jsx(l,{children:`Format as ${e.toLowerCase()}`})]},e))})})};function y({side:o,align:e,delay:g,open:p,nearEdge:u}){return r.jsx("div",{className:"pf-tooltip-story-frame","data-near-edge":u||void 0,children:r.jsx(m,{delay:g,children:r.jsxs(n,{defaultOpen:p,children:[r.jsx(d,{render:r.jsx(c,{emphasis:"secondary"}),children:"Details"}),r.jsx(l,{side:o,align:e,children:"Keyboard and pointer description"})]},String(p))})})}s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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

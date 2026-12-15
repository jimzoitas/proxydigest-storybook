import{j as r}from"./iframe-DqNC_tlw.js";import{T as n,c as m,a as d,b as l}from"./tooltip-DM-iV0qF.js";import{B as c}from"./button-C6CBDX5g.js";import"./preload-helper-PPVm8Dsz.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./TooltipProvider-r27Ql19-.js";import"./ReactStore-DJ-3Le2q.js";import"./index-B4zIzd6z.js";import"./index-DkcQbpoe.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CM5T-c6A.js";import"./useIsoLayoutEffect-EzCssmyF.js";import"./useRenderElement-CcpAQ9aQ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-WZ7S1QoX.js";import"./with-selector-B7qxnJ4r.js";import"./FloatingRootStore-BzQ5T8qA.js";import"./useOpenChangeComplete-c0epT2Oe.js";import"./useAnimationFrame-BIUgbLzP.js";import"./useOnMount-BqYqLAen.js";import"./useTimeout-B-OZUzqg.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BUYQvmnA.js";import"./store-Bk1Fh4_-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DOFESRJM.js";import"./useBaseUiId-CuZkhRxE.js";import"./safePolygon-Bh8GRAow.js";import"./useFocus-C1UI0sns.js";import"./usePopupHandleStore-Da_7loOc.js";import"./FloatingPortalLite-2ch51lbf.js";import"./usePositioner-DMfT9GMf.js";import"./DirectionContext-isFc8ise.js";import"./indicator-C5r7ykGP.js";import"./Button-BFJ4AWzm.js";import"./useButton-BWIwkOKy.js";import"./loader-circle-BeNSxssc.js";import"./createLucideIcon-BppfebZd.js";const nr={title:"Design System Package/Tooltip",component:n,parameters:{layout:"fullscreen",controls:{include:["side","align","delay"]}},args:{side:"top",align:"center"},argTypes:{side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},delay:{control:"number"}},render:o=>r.jsx(y,{...o})},s={},a={args:{open:!0}},t={args:{open:!0,nearEdge:!0,side:"right"}},i={parameters:{controls:{include:["delay"]}},render:({delay:o})=>r.jsx("div",{className:"pf-tooltip-story-frame",children:r.jsx(m,{delay:o,children:["Bold","Italic","Underline","Link"].map(e=>r.jsxs(n,{children:[r.jsx(d,{render:r.jsx(c,{emphasis:"secondary"}),children:e}),r.jsx(l,{children:`Format as ${e.toLowerCase()}`})]},e))})})};function y({side:o,align:e,delay:g,open:p,nearEdge:u}){return r.jsx("div",{className:"pf-tooltip-story-frame","data-near-edge":u||void 0,children:r.jsx(m,{delay:g,children:r.jsxs(n,{defaultOpen:p,children:[r.jsx(d,{render:r.jsx(c,{emphasis:"secondary"}),children:"Details"}),r.jsx(l,{side:o,align:e,children:"Keyboard and pointer description"})]},String(p))})})}s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
tooltip straight away. Hover across the toolbar to try it.`,...i.parameters?.docs?.description}}};const pr=["Playground","Open","NearScreenEdge","DelayGroup"];export{i as DelayGroup,t as NearScreenEdge,a as Open,s as Playground,pr as __namedExportsOrder,nr as default};

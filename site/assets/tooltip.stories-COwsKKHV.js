import{j as r}from"./iframe-i6MhiFmr.js";import{T as n,c as m,a as d,b as l}from"./tooltip-C_LM71dW.js";import{B as c}from"./button-D_gPABzV.js";import"./preload-helper-PPVm8Dsz.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./TooltipProvider-BeSksmg8.js";import"./ReactStore-n0eYyWf3.js";import"./index-BAMbBy-A.js";import"./index-C-_TaBGm.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-SzwBIZPd.js";import"./useIsoLayoutEffect-qt-2j0HM.js";import"./useRenderElement-DEUxJ01l.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BofqVeyE.js";import"./with-selector-CUMX5_9m.js";import"./FloatingRootStore-CwOAcSS5.js";import"./useOpenChangeComplete-DODbWNlg.js";import"./useAnimationFrame-BbYp5k4A.js";import"./useOnMount-B3WsoRBk.js";import"./useTimeout-COJ1QIy3.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BNVEEc9Q.js";import"./store-D7AvrXKW.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BWz2dVya.js";import"./useBaseUiId-CQxdFwWv.js";import"./safePolygon-I8aT1HhO.js";import"./useFocus-C80RStvH.js";import"./usePopupHandleStore-CNF1s_tK.js";import"./FloatingPortalLite-CHGyyRED.js";import"./usePositioner-BWPf2C92.js";import"./DirectionContext-DA4HGf3-.js";import"./indicator-DizhcI84.js";import"./Button-BefzQ3lt.js";import"./useButton-I8cm330z.js";import"./loader-circle-CXdxXfFv.js";import"./createLucideIcon-B0jLMITO.js";const nr={title:"Design System Package/Tooltip",component:n,parameters:{layout:"fullscreen",controls:{include:["side","align","delay"]}},args:{side:"top",align:"center"},argTypes:{side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},delay:{control:"number"}},render:o=>r.jsx(y,{...o})},s={},a={args:{open:!0}},t={args:{open:!0,nearEdge:!0,side:"right"}},i={parameters:{controls:{include:["delay"]}},render:({delay:o})=>r.jsx("div",{className:"pf-tooltip-story-frame",children:r.jsx(m,{delay:o,children:["Bold","Italic","Underline","Link"].map(e=>r.jsxs(n,{children:[r.jsx(d,{render:r.jsx(c,{emphasis:"secondary"}),children:e}),r.jsx(l,{children:`Format as ${e.toLowerCase()}`})]},e))})})};function y({side:o,align:e,delay:g,open:p,nearEdge:u}){return r.jsx("div",{className:"pf-tooltip-story-frame","data-near-edge":u||void 0,children:r.jsx(m,{delay:g,children:r.jsxs(n,{defaultOpen:p,children:[r.jsx(d,{render:r.jsx(c,{emphasis:"secondary"}),children:"Details"}),r.jsx(l,{side:o,align:e,children:"Keyboard and pointer description"})]},String(p))})})}s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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

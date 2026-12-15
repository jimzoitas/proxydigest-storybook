import{j as r}from"./iframe-BEV99J4v.js";import{T as n,c as m,a as d,b as l}from"./tooltip-pgEPbRXS.js";import{B as c}from"./button-D7QDdDrx.js";import"./preload-helper-PPVm8Dsz.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./TooltipProvider-Dte2vWLA.js";import"./ReactStore-DUyLkQic.js";import"./index-hjlM5taA.js";import"./index-DBGqb66k.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Ce9NYsGn.js";import"./useIsoLayoutEffect-BWe8hBau.js";import"./useRenderElement-Be_yXVG8.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DHm0A_DX.js";import"./with-selector-BzCzTQfG.js";import"./FloatingRootStore-I3Lwb8Oo.js";import"./useOpenChangeComplete-Dlou8MnR.js";import"./useAnimationFrame-oxo6o4pR.js";import"./useOnMount-C2YY0QZ-.js";import"./useTimeout-D2ONoCO9.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DOmbJiKg.js";import"./store-C7MASxrH.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DL8V_dig.js";import"./useBaseUiId-DyqorJSx.js";import"./safePolygon-nTAshRTs.js";import"./useFocus-D_wZtVeV.js";import"./usePopupHandleStore-DN2EFmyo.js";import"./FloatingPortalLite-479GUHgq.js";import"./usePositioner-DoUw1g4z.js";import"./DirectionContext-CHnL6KHd.js";import"./indicator-D68EOK2W.js";import"./Button-CivRYL_h.js";import"./useButton-D1fECkXq.js";import"./loader-circle-BrCIvTd5.js";import"./createLucideIcon-QzCWdexp.js";const nr={title:"Design System Package/Tooltip",component:n,parameters:{layout:"fullscreen",controls:{include:["side","align","delay"]}},args:{side:"top",align:"center"},argTypes:{side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},delay:{control:"number"}},render:o=>r.jsx(y,{...o})},s={},a={args:{open:!0}},t={args:{open:!0,nearEdge:!0,side:"right"}},i={parameters:{controls:{include:["delay"]}},render:({delay:o})=>r.jsx("div",{className:"pf-tooltip-story-frame",children:r.jsx(m,{delay:o,children:["Bold","Italic","Underline","Link"].map(e=>r.jsxs(n,{children:[r.jsx(d,{render:r.jsx(c,{emphasis:"secondary"}),children:e}),r.jsx(l,{children:`Format as ${e.toLowerCase()}`})]},e))})})};function y({side:o,align:e,delay:g,open:p,nearEdge:u}){return r.jsx("div",{className:"pf-tooltip-story-frame","data-near-edge":u||void 0,children:r.jsx(m,{delay:g,children:r.jsxs(n,{defaultOpen:p,children:[r.jsx(d,{render:r.jsx(c,{emphasis:"secondary"}),children:"Details"}),r.jsx(l,{side:o,align:e,children:"Keyboard and pointer description"})]},String(p))})})}s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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

import{j as t}from"./iframe-Sl9476fi.js";/* empty css                      */import{T as e}from"./tooltip-core-D1QZZ6mj.js";import{B as o}from"./button-B24zqb9a.js";import{c as T}from"./tooltip-Bpyxjhh6.js";import{I as B}from"./info-BOuVf2v6.js";import{C as j}from"./circle-question-mark-B7drhnpd.js";import{T as v}from"./triangle-alert-CxlZuAps.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DImzEioU.js";import"./useRender-DUuI_Ni7.js";import"./useRenderElement-iv3Q1r-a.js";import"./Indicator-kGl4Exg2.js";import"./cn-a2cGjBH1.js";import"./Button-hFmAV1bL.js";import"./useButton-CZCHCmN7.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CGYThbgP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BTc7HcIg.js";import"./createLucideIcon-csgJm7aA.js";/* empty css                 */import"./overlay-anchored-C-JsXkOG.js";import"./numeric-defaults-RYMSUR0g.js";import"./TooltipProvider-DU5QkViz.js";import"./ReactStore-SnKmFjS4.js";import"./index-DVjkwZ4X.js";import"./index-BEXdnYXz.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B9pCebBR.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CGOeHwKr.js";import"./with-selector-DGzTtunV.js";import"./FloatingRootStore-CtjfhZcI.js";import"./useOpenChangeComplete-BZ6dLph7.js";import"./useAnimationFrame-B9gPQ5y8.js";import"./useOnMount-CAwUTtqz.js";import"./useTimeout-DUX0OJzL.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DKCQbbjj.js";import"./store-CC9ZXDn6.js";import"./useValueAsRef-CPUJB09u.js";import"./useBaseUiId-BxhNJ_sG.js";import"./safePolygon-DRzr7PIX.js";import"./useFocus-Ci1pRaMB.js";import"./usePopupHandleStore-Ci7fu452.js";import"./FloatingPortalLite-DZ_Bg_XR.js";import"./usePositioner-BbABe8oX.js";import"./DirectionContext-CwW_PyxB.js";import"./as-child-button-BKUn6EJw.js";import"./overlay-events-DX0noCzG.js";/* empty css                            */import"./PopoverPopup-B3TLphEr.js";import"./useTriggerFocusGuards-PrOldCol.js";import"./useOpenInteractionType-BgqBYdhZ.js";import"./useValueChanged-BbeQgevO.js";import"./inertValue-CwZijkGi.js";import"./useTriggerSwitchTransition-CkVSMAoa.js";import"./useAnchoredPopupScrollLock-D1DMd1Va.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Cdlxx5gu.js";import"./PreviewCardPopup-BuzQIZnm.js";import"./use-group-length-Bp4KG1-y.js";const zt={title:"Components/Feedback/Tooltip Wrapper",id:"proxy-reusables-tooltipcore",component:e,decorators:[x=>t.jsx(T,{delayDuration:200,children:t.jsx(x,{})})],parameters:{layout:"centered"},tags:["autodocs"],argTypes:{disabled:{control:"boolean",description:"When true, the tooltip will never open"},side:{control:"select",options:["top","right","bottom","left"],description:"The preferred side of the trigger to render against"},sideOffset:{control:"number",description:"The distance in pixels from the trigger"},content:{description:"The content to display in the tooltip"}}},r={args:{trigger:t.jsx(o,{children:"Hover me"}),content:"This is a helpful tooltip!",side:"top"}},n={args:{children:t.jsx(o,{variant:"outline",children:"Hover for info"}),content:"You can pass children instead of trigger prop",side:"top"}},i={args:{trigger:t.jsx(o,{children:"Top"}),content:"Tooltip appears on top",side:"top"}},s={args:{trigger:t.jsx(o,{children:"Right"}),content:"Tooltip appears on the right",side:"right"}},a={args:{trigger:t.jsx(o,{children:"Bottom"}),content:"Tooltip appears below",side:"bottom"}},p={args:{trigger:t.jsx(o,{children:"Left"}),content:"Tooltip appears on the left",side:"left"}},c={args:{trigger:t.jsx(o,{size:"icon",variant:"ghost",children:t.jsx(B,{className:"pf-story-icon"})}),content:"Additional information about this feature",side:"top"}},m={args:{trigger:t.jsx(o,{size:"icon",variant:"outline",children:t.jsx(j,{className:"pf-story-icon"})}),content:"Click for help documentation",side:"right"}},l={args:{trigger:t.jsx(o,{size:"icon",variant:"destructive",children:t.jsx(v,{className:"pf-story-icon"})}),content:"Warning: This action cannot be undone",side:"bottom"}},d={args:{trigger:t.jsx(o,{children:"Hover me (disabled tooltip)"}),content:"You should not see this",disabled:!0}},g={args:{trigger:t.jsx(o,{variant:"secondary",children:"Rich Content"}),content:t.jsxs("div",{className:"pf-story-compact-stack",children:[t.jsx("p",{className:"pf-story-heading-weight",children:"Tooltip Title"}),t.jsxs("p",{className:"pf-story-body",children:["Tooltips can contain ",t.jsx("strong",{children:"rich content"})," including:"]}),t.jsxs("ul",{className:"pf-story-tooltip-core-instructions",children:[t.jsx("li",{children:"Multiple paragraphs"}),t.jsx("li",{children:"Formatted text"}),t.jsx("li",{children:"Lists and more"})]})]}),side:"top"}},u={args:{trigger:t.jsx(o,{children:"Large Offset"}),content:"This tooltip has a custom offset of 20px",side:"top",sideOffset:20}},h={args:{trigger:t.jsx("span",{className:"pf-story-tooltip-core-help-anchor",children:"Hover over this text"}),content:"Tooltips work on any element, not just buttons!",side:"top"}},f={args:{trigger:t.jsx(o,{children:"Top"}),content:"Top position",side:"top"},render:()=>t.jsxs("div",{className:"pf-story-tooltip-core-comparison",children:[t.jsx(e,{trigger:t.jsx(o,{children:"Top"}),content:"Top position",side:"top"}),t.jsxs("div",{className:"pf-story-tooltip-core-placements",children:[t.jsx(e,{trigger:t.jsx(o,{children:"Left"}),content:"Left position",side:"left"}),t.jsx(e,{trigger:t.jsx(o,{children:"Right"}),content:"Right position",side:"right"})]}),t.jsx(e,{trigger:t.jsx(o,{children:"Bottom"}),content:"Bottom position",side:"bottom"})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button>Hover me</Button>,
    content: "This is a helpful tooltip!",
    side: "top"
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    children: <Button variant="outline">Hover for info</Button>,
    content: "You can pass children instead of trigger prop",
    side: "top"
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button>Top</Button>,
    content: "Tooltip appears on top",
    side: "top"
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button>Right</Button>,
    content: "Tooltip appears on the right",
    side: "right"
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button>Bottom</Button>,
    content: "Tooltip appears below",
    side: "bottom"
  }
}`,...a.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button>Left</Button>,
    content: "Tooltip appears on the left",
    side: "left"
  }
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button size="icon" variant="ghost">
        <Info className="pf-story-icon" />
      </Button>,
    content: "Additional information about this feature",
    side: "top"
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button size="icon" variant="outline">
        <HelpCircle className="pf-story-icon" />
      </Button>,
    content: "Click for help documentation",
    side: "right"
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button size="icon" variant="destructive">
        <AlertTriangle className="pf-story-icon" />
      </Button>,
    content: "Warning: This action cannot be undone",
    side: "bottom"
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button>Hover me (disabled tooltip)</Button>,
    content: "You should not see this",
    disabled: true
  }
}`,...d.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button variant="secondary">Rich Content</Button>,
    content: <div className="pf-story-compact-stack">
        <p className="pf-story-heading-weight">Tooltip Title</p>
        <p className="pf-story-body">
          Tooltips can contain <strong>rich content</strong> including:
        </p>
        <ul className="pf-story-tooltip-core-instructions">
          <li>Multiple paragraphs</li>
          <li>Formatted text</li>
          <li>Lists and more</li>
        </ul>
      </div>,
    side: "top"
  }
}`,...g.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button>Large Offset</Button>,
    content: "This tooltip has a custom offset of 20px",
    side: "top",
    sideOffset: 20
  }
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <span className="pf-story-tooltip-core-help-anchor">Hover over this text</span>,
    content: "Tooltips work on any element, not just buttons!",
    side: "top"
  }
}`,...h.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button>Top</Button>,
    content: "Top position",
    side: "top"
  },
  render: () => <div className="pf-story-tooltip-core-comparison">
      <TooltipCore trigger={<Button>Top</Button>} content="Top position" side="top" />
      <div className="pf-story-tooltip-core-placements">
        <TooltipCore trigger={<Button>Left</Button>} content="Left position" side="left" />
        <TooltipCore trigger={<Button>Right</Button>} content="Right position" side="right" />
      </div>
      <TooltipCore trigger={<Button>Bottom</Button>} content="Bottom position" side="bottom" />
    </div>
}`,...f.parameters?.docs?.source}}};const At=["Default","WithChildren","PositionTop","PositionRight","PositionBottom","PositionLeft","WithInfoIcon","WithHelpIcon","WithWarningIcon","Disabled","RichContent","CustomOffset","OnTextElement","AllPositions"];export{f as AllPositions,u as CustomOffset,r as Default,d as Disabled,h as OnTextElement,a as PositionBottom,p as PositionLeft,s as PositionRight,i as PositionTop,g as RichContent,n as WithChildren,m as WithHelpIcon,c as WithInfoIcon,l as WithWarningIcon,At as __namedExportsOrder,zt as default};

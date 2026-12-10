import{j as a}from"./iframe-BhKa0GNu.js";import{C as c}from"./ConnectionStatusIndicator-CFdlA5-o.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-CLJs9ydg.js";/* empty css                 */import"./overlay-anchored-qXnlpAbX.js";import"./numeric-defaults-CmUSL4q5.js";import"./slot-DyRs1ZqT.js";import"./useRender-Chyj5-Zg.js";import"./useRenderElement-5fdFf-l4.js";import"./TooltipProvider-D0wq_3jc.js";import"./ReactStore-CvHCnpj9.js";import"./index-C_3Wkv_i.js";import"./index-CcSskDXK.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bz69Grpi.js";import"./useIsoLayoutEffect-DvAeRvgl.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-C9FsSXtY.js";import"./with-selector-D76mLH9U.js";import"./FloatingRootStore-DVe5wp24.js";import"./useOpenChangeComplete-kuUdN9_i.js";import"./useAnimationFrame-DV8Kk6ex.js";import"./useOnMount-D93ZSx1R.js";import"./useTimeout-B3EjDRAO.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CCL0Hog4.js";import"./store-bwDXshci.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-bi8NAT9g.js";import"./useBaseUiId-B7Zp4TeC.js";import"./safePolygon-CI3AlAMh.js";import"./useFocus-BzZKnyfm.js";import"./usePopupHandleStore-CMLcGYGM.js";import"./FloatingPortalLite-DYJBHt_4.js";import"./usePositioner-B8huDF1S.js";import"./DirectionContext-C78ilktf.js";import"./as-child-button-BZQvHMl5.js";import"./overlay-events-BrflWSSd.js";/* empty css                            */import"./PopoverPopup-Db_cX5ib.js";import"./useButton-DZ6D0Hct.js";import"./useTriggerFocusGuards-I49Xb1d5.js";import"./useOpenInteractionType-C-5wci9n.js";import"./useValueChanged-B-hL8IzN.js";import"./inertValue-yPW4rS82.js";import"./useTriggerSwitchTransition-DPVWoFH5.js";import"./useAnchoredPopupScrollLock-Csf58eBv.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CeNmQ-Iq.js";import"./PreviewCardPopup-D_xPwHWe.js";import"./use-group-length-DlMqwaOj.js";import"./Typography-Depn2gGK.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByText("Unstable Connection")).toBeVisible();
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    health: "stable"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByText("Connected")).not.toBeInTheDocument();
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    health: "disconnected"
  }
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    health: "offline"
  }
}`,...r.parameters?.docs?.source}}};const yt=["Playground","Stable","Disconnected","Offline"];export{n as Disconnected,r as Offline,e as Playground,o as Stable,yt as __namedExportsOrder,ut as default};

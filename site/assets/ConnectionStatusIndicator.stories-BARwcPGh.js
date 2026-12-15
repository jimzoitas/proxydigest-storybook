import{j as a}from"./iframe-BEV99J4v.js";import{C as c}from"./ConnectionStatusIndicator-BJZbW_Ze.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-BVfGs37b.js";/* empty css                 */import"./overlay-anchored-BLdrE9oc.js";import"./numeric-defaults-C8oNDY07.js";import"./slot-BusFMuyG.js";import"./useRender-DFqHCebk.js";import"./useRenderElement-Be_yXVG8.js";import"./TooltipProvider-Dte2vWLA.js";import"./ReactStore-DUyLkQic.js";import"./index-hjlM5taA.js";import"./index-DBGqb66k.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Ce9NYsGn.js";import"./useIsoLayoutEffect-BWe8hBau.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DHm0A_DX.js";import"./with-selector-BzCzTQfG.js";import"./FloatingRootStore-I3Lwb8Oo.js";import"./useOpenChangeComplete-Dlou8MnR.js";import"./useAnimationFrame-oxo6o4pR.js";import"./useOnMount-C2YY0QZ-.js";import"./useTimeout-D2ONoCO9.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DOmbJiKg.js";import"./store-C7MASxrH.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DL8V_dig.js";import"./useBaseUiId-DyqorJSx.js";import"./safePolygon-nTAshRTs.js";import"./useFocus-D_wZtVeV.js";import"./usePopupHandleStore-DN2EFmyo.js";import"./FloatingPortalLite-479GUHgq.js";import"./usePositioner-DoUw1g4z.js";import"./DirectionContext-CHnL6KHd.js";import"./as-child-button-D-1JhpNq.js";import"./overlay-events-DcuqQY3y.js";/* empty css                            */import"./PopoverPopup-C0VQLwqE.js";import"./useButton-D1fECkXq.js";import"./useTriggerFocusGuards-CpvDoxa5.js";import"./useOpenInteractionType-srZaoaO_.js";import"./useValueChanged-oxRkNTMh.js";import"./inertValue-OsdDr5n9.js";import"./useTriggerSwitchTransition-DXdyrfGg.js";import"./useAnchoredPopupScrollLock-BhEK8slF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CiUPw3Ca.js";import"./PreviewCardPopup-iYx3HY0p.js";import"./use-group-length-B6uudMDc.js";import"./Typography-zVAnCiZ4.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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

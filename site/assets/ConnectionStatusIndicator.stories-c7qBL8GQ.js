import{j as a}from"./iframe-Cp_sHRq3.js";import{C as c}from"./ConnectionStatusIndicator-B4atejXX.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-CY5ujJso.js";/* empty css                 */import"./overlay-anchored-D7oeUJrp.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-BFyHU8sF.js";import"./useRender-DTSzhKjJ.js";import"./useRenderElement-BLf1H7vI.js";import"./TooltipProvider-DvSNB9kd.js";import"./ReactStore-ppjwMVST.js";import"./index-DzAoa-A8.js";import"./index-BEIb6dEt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-OyOrnHTE.js";import"./useIsoLayoutEffect-BrSAgmqV.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CbN2exqg.js";import"./with-selector-CTJvd00K.js";import"./FloatingRootStore-C5AEVfDp.js";import"./useOpenChangeComplete-D-P_4xD7.js";import"./useAnimationFrame-Bvg3N5kf.js";import"./useOnMount-Co2MH6RN.js";import"./useTimeout-CDglJLiK.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CwLH58ti.js";import"./store-DV-dZYOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BI9jorix.js";import"./useBaseUiId-I7iAphPN.js";import"./safePolygon-BJNTA7eB.js";import"./useFocus-CxGRqt1L.js";import"./usePopupHandleStore-JlAm-gD5.js";import"./FloatingPortalLite-BVdTHKrU.js";import"./usePositioner-BtZo0w7u.js";import"./DirectionContext-BVLYhRB5.js";import"./as-child-button-BEl8YwZX.js";import"./overlay-events-VGQeK2Be.js";/* empty css                            */import"./PopoverPopup-D_RyxegR.js";import"./useButton-BJyDTRDn.js";import"./useTriggerFocusGuards-BoflbTy-.js";import"./useOpenInteractionType-DINnVki6.js";import"./useValueChanged-c_6qHEap.js";import"./inertValue-fJAo3mFH.js";import"./useTriggerSwitchTransition-BP7jll65.js";import"./useAnchoredPopupScrollLock-0MrDCFrk.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CNb_3ac-.js";import"./PreviewCardPopup-B2J-nJ4R.js";import"./use-group-length-Dj36liTo.js";import"./Typography-B78ukZiK.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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

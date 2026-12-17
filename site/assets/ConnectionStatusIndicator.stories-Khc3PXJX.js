import{j as a}from"./iframe-DSnPVfSx.js";import{C as c}from"./ConnectionStatusIndicator-08A3cwuD.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-ewzwCHQV.js";/* empty css                 */import"./overlay-anchored-DDW_EZlw.js";import"./numeric-defaults-C4vUe1JI.js";import"./slot-CDylHYNQ.js";import"./useRender-C38QX5WF.js";import"./useRenderElement-CfUyKnMf.js";import"./TooltipProvider-0uCf0f8Z.js";import"./ReactStore-CK69uc7a.js";import"./index-BnewqLZZ.js";import"./index-C4LTS2Oy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C6ZAbonZ.js";import"./useIsoLayoutEffect-B1J1KsVg.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-W6EpYtBJ.js";import"./with-selector-CuRSG7jS.js";import"./FloatingRootStore-Diftpc_2.js";import"./useOpenChangeComplete-CUdeVdYZ.js";import"./useAnimationFrame-B8sCKFDK.js";import"./useOnMount-BD1KVWtN.js";import"./useTimeout-jwrGuEg9.js";import"./useTransitionStatus-B7dI_SmZ.js";import"./store-v-o4khLo.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DxTJ0yI-.js";import"./useBaseUiId-Cune00ej.js";import"./safePolygon-DsxamGWP.js";import"./useFocus-Cis9T_9A.js";import"./usePopupHandleStore-D0RyTGR5.js";import"./FloatingPortalLite-DNrvvzxs.js";import"./usePositioner-De1NcAfQ.js";import"./DirectionContext-DAt24B8w.js";import"./as-child-button-ZxHp7gXX.js";import"./overlay-events-BsVa1X2w.js";/* empty css                            */import"./PopoverPopup-Bh9WjanZ.js";import"./useButton-4l6fYCz0.js";import"./useTriggerFocusGuards-CyYg4WDe.js";import"./useOpenInteractionType-C89dP72C.js";import"./useValueChanged-TKkqpPbq.js";import"./inertValue-B4CLku-J.js";import"./useTriggerSwitchTransition-CUCq0Lfa.js";import"./useAnchoredPopupScrollLock-Cx7tKkS1.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B-DkIgGT.js";import"./PreviewCardPopup-0_ctm_X8.js";import"./use-group-length-LTqU8FVs.js";import"./Typography-68rpY_lB.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ht={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source}}};const ut=["Playground","Stable","Disconnected","Offline"];export{n as Disconnected,r as Offline,e as Playground,o as Stable,ut as __namedExportsOrder,ht as default};

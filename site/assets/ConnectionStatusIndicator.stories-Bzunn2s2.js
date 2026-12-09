import{j as a}from"./iframe-BUDaFdQ9.js";import{C as c}from"./ConnectionStatusIndicator-CHJdnEPP.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-C9nw5F6K.js";/* empty css                 */import"./overlay-anchored-CwvDgLWT.js";import"./numeric-defaults-CmUSL4q5.js";import"./slot-CGyEd-P5.js";import"./useRender-CwM6MYf9.js";import"./useRenderElement-Cjfvgsqw.js";import"./TooltipProvider-D4JVa9kp.js";import"./ReactStore-C-kVFQO4.js";import"./index-BvkMOXB4.js";import"./index-D3vewdwn.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BXnykhF_.js";import"./useIsoLayoutEffect-DcSnwA-s.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CPKFAday.js";import"./with-selector-DyP5kNBn.js";import"./FloatingRootStore-BYBzGxjs.js";import"./useOpenChangeComplete-RagWl_mZ.js";import"./useAnimationFrame-B7gpASwr.js";import"./useOnMount-Ce7taJXD.js";import"./useTimeout-BvA7dCdn.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-scHsS7mF.js";import"./store-CXvyP9Yz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DtFihlBQ.js";import"./useBaseUiId-BGg-IntV.js";import"./safePolygon-DJg6BQvo.js";import"./useFocus-DkymAfw3.js";import"./usePopupHandleStore-hfPTFmJt.js";import"./FloatingPortalLite-BoH-ft_-.js";import"./usePositioner-D7_Mcxsj.js";import"./DirectionContext-B3MjGDN7.js";import"./as-child-button-CK_zDycv.js";import"./overlay-events-CaGwGaKl.js";/* empty css                            */import"./PopoverPopup-VowD_vjg.js";import"./useButton-DVqP3gGh.js";import"./useTriggerFocusGuards-BHWIJxHs.js";import"./useOpenInteractionType-WH1NNcbU.js";import"./useValueChanged-BnT54ixY.js";import"./inertValue-BtABreOZ.js";import"./useTriggerSwitchTransition-Bcc9TCAI.js";import"./useAnchoredPopupScrollLock-ZY4-FU2c.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CLj3OxlE.js";import"./PreviewCardPopup-Bvdhiva1.js";import"./use-group-length-Cv0swqMR.js";import"./Typography-C2fQphel.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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

import{j as a}from"./iframe-D52HIzNA.js";import{C as c}from"./ConnectionStatusIndicator-B1r3HT5t.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-gsx1-sDp.js";/* empty css                 */import"./overlay-anchored-Bs34pb1Z.js";import"./numeric-defaults-CmUSL4q5.js";import"./slot-C5X5g4bu.js";import"./useRender-BznO1try.js";import"./useRenderElement-3P22fAui.js";import"./TooltipProvider-XEd42Q9R.js";import"./ReactStore-CGFEybf3.js";import"./index-UBGslRZB.js";import"./index-C4sQyWl-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BNGTHD7g.js";import"./useIsoLayoutEffect-A2kRieax.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BC_cRVGU.js";import"./with-selector-C7sZOiS8.js";import"./FloatingRootStore-C6OqcoIE.js";import"./useOpenChangeComplete-k0Aat7aG.js";import"./useAnimationFrame-CZqsNbwH.js";import"./useOnMount-rNbKPzy4.js";import"./useTimeout-BpXq7kct.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DcFHpfdx.js";import"./store-DPSiH-yg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DF-bMjg5.js";import"./useBaseUiId-BK4dNp5-.js";import"./safePolygon-BQYilgtJ.js";import"./useFocus-D1DV0HPM.js";import"./usePopupHandleStore-lKBAt78W.js";import"./FloatingPortalLite-DWDg53cc.js";import"./usePositioner-ChNBaPSy.js";import"./DirectionContext-DslVTnxo.js";import"./as-child-button-CsrearLv.js";import"./overlay-events-BlWWV7jY.js";/* empty css                            */import"./PopoverPopup-Cre_jtzB.js";import"./useButton-SXOSi1lZ.js";import"./useTriggerFocusGuards-13AOvvkg.js";import"./useOpenInteractionType-mAH4Dv7C.js";import"./useValueChanged-BdHyllZK.js";import"./inertValue-B5_nbqQ5.js";import"./useTriggerSwitchTransition-LkCmisKy.js";import"./useAnchoredPopupScrollLock-CN_cBgHJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DLugN4tM.js";import"./PreviewCardPopup-BvpX80ln.js";import"./use-group-length--kbu4hGF.js";import"./Typography-D449g2Wp.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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

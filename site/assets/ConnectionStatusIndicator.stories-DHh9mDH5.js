import{j as a}from"./iframe-Dmyngb4V.js";import{C as c}from"./ConnectionStatusIndicator-CLSN27Oz.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-BxWZZxyZ.js";/* empty css                 */import"./overlay-anchored-Dv9reLCi.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-BBu7yhpm.js";import"./useRender-ahbmlYll.js";import"./useRenderElement-B1YAQvgS.js";import"./TooltipProvider-CGjAFkxb.js";import"./ReactStore-LDacODwM.js";import"./index-BbyXlttI.js";import"./index-BfUWrE72.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Du4czrXG.js";import"./useIsoLayoutEffect-CzffXN8j.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ZQ_yBXiM.js";import"./with-selector-CWTQEFPA.js";import"./FloatingRootStore-DpEmV2YM.js";import"./useOpenChangeComplete-D6xI54gw.js";import"./useAnimationFrame-B5uLvDAm.js";import"./useOnMount-BpUexqoz.js";import"./useTimeout-XQb_tROR.js";import"./useTransitionStatus-scB9qa2X.js";import"./store-DFRJqBcJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CUrVVf3V.js";import"./useBaseUiId-1t8gcawr.js";import"./safePolygon-CfyvACTU.js";import"./useFocus-BMCLtAJE.js";import"./usePopupHandleStore-Bte6ha46.js";import"./FloatingPortalLite-CoC1YkYs.js";import"./usePositioner-DU6me53k.js";import"./DirectionContext-DtFFlKuG.js";import"./as-child-button-CSkEu_NV.js";import"./overlay-events-BuSfbj35.js";/* empty css                            */import"./PopoverPopup-DGGylR9F.js";import"./useButton-QOnxzq6X.js";import"./useTriggerFocusGuards-Nt9opNXS.js";import"./useOpenInteractionType-C1_ULxCe.js";import"./useValueChanged-Bya6pv8p.js";import"./inertValue-C659g-sp.js";import"./useTriggerSwitchTransition-CFZ7ycwa.js";import"./useAnchoredPopupScrollLock-pbc0ZIcH.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CgTmpuEl.js";import"./PreviewCardPopup-BoS95jPy.js";import"./use-group-length-72WJilOj.js";import"./Typography-B6MM7B2M.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ht={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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

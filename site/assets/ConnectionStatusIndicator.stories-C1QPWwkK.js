import{j as a}from"./iframe-D4FN-dFz.js";import{C as c}from"./ConnectionStatusIndicator-9Odt3I-q.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-hORIQqfg.js";/* empty css                 */import"./overlay-anchored-CB2olsey.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-BE6jmlU3.js";import"./useRender-R1qBodfu.js";import"./useRenderElement-JJiiO2Gq.js";import"./TooltipProvider-CgnxL2Qi.js";import"./ReactStore-C-9yXa-g.js";import"./index-8QkxZiPn.js";import"./index-BcOO-J27.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BFgLoe3v.js";import"./useIsoLayoutEffect-CYmnBHZB.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C_sGlBK3.js";import"./with-selector-BeeEGVu8.js";import"./FloatingRootStore-lbwKER38.js";import"./useOpenChangeComplete-CKQO99Gy.js";import"./useAnimationFrame-BRrNyAFQ.js";import"./useOnMount-CFN17OAg.js";import"./useTimeout-pySOVBKV.js";import"./useTransitionStatus-Byvs-D6x.js";import"./store-RUHm2yij.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BdtEkinx.js";import"./useBaseUiId-gNOCGpCa.js";import"./safePolygon-8q-1VGhh.js";import"./useFocus-Cqm5jEAU.js";import"./usePopupHandleStore-4Pph2baW.js";import"./FloatingPortalLite-C4Mw7jmb.js";import"./usePositioner-iIdHE0GC.js";import"./DirectionContext-Cq8s09aO.js";import"./as-child-button-dXm55D7R.js";import"./overlay-events-QYgM1KTS.js";/* empty css                            */import"./PopoverPopup-HENO_jBY.js";import"./useButton-C4T2Vj-P.js";import"./useTriggerFocusGuards-BBAWE7QA.js";import"./useOpenInteractionType-DSggwbmX.js";import"./useValueChanged-CIFlIzDu.js";import"./inertValue-CQxrzhjj.js";import"./useTriggerSwitchTransition-Bs-iJrvp.js";import"./useAnchoredPopupScrollLock-koo9sJH8.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DiAoZypr.js";import"./PreviewCardPopup-D1ykQxJv.js";import"./use-group-length-DSHPfSWm.js";import"./Typography-WvPYJF2Q.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ht={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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

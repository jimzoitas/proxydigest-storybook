import{j as t}from"./iframe-91xs5pTf.js";/* empty css                      */import{R as w,M as f,E as D,D as v,a as x}from"./RegenerateHint-CUnLQv_5.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DZR6tWz4.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BRBHjsNr.js";import"./useRender-k9Ws8iiY.js";import"./useRenderElement-DMF2Q5C4.js";import"./Indicator-Cl9pDUaO.js";import"./cn-a2cGjBH1.js";import"./Button-DQYF0Gbz.js";import"./useButton-6k004Mdy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BdUlsmI7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BICq4pjn.js";import"./createLucideIcon-D4aq0Afk.js";import"./Typography-Dm5WG-Cu.js";import"./tooltip-C7aN8XRl.js";/* empty css                 */import"./overlay-anchored-q4KKbWwY.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-BT-jS7iR.js";import"./ReactStore-CGTCMmKM.js";import"./index-COZn_8Aq.js";import"./index-BMJFfxKM.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DVCrse32.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DOAVR-JX.js";import"./with-selector-q06zRp3H.js";import"./FloatingRootStore-Cp1Sw8kb.js";import"./useOpenChangeComplete-B6oVjlg2.js";import"./useAnimationFrame-C-ipZOnK.js";import"./useOnMount-DaPlvlcM.js";import"./useTimeout-puo15w67.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BBgZOXbd.js";import"./store-DpAoKZLm.js";import"./useValueAsRef-vWV1JUUv.js";import"./useBaseUiId-CUEUsB7D.js";import"./safePolygon-VqSR2wcJ.js";import"./useFocus-DcWvuV7c.js";import"./usePopupHandleStore--nzGg9Ij.js";import"./FloatingPortalLite-CvKnilYI.js";import"./usePositioner-BcnjToqP.js";import"./DirectionContext-DQZY7wdQ.js";import"./as-child-button-CM_N30Pg.js";import"./overlay-events-DJwyi6aR.js";/* empty css                            */import"./PopoverPopup-BAJKdQRW.js";import"./useTriggerFocusGuards-CQar0GI4.js";import"./useOpenInteractionType-Dd2a4UvH.js";import"./useValueChanged-AOuWlG3a.js";import"./inertValue-BJDctQdm.js";import"./useTriggerSwitchTransition-Do16HzKJ.js";import"./useAnchoredPopupScrollLock-QQ8loZTN.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C-wGb8d9.js";import"./PreviewCardPopup-D7ZinMSV.js";import"./use-group-length-DcxiQFmi.js";import"./index-C6spud9v.js";import"./trackPosthogEvent-DitLA4b7.js";import"./store-JSBJaNBr.js";import"./index-BQtWxsvZ.js";import"./helpers-BY-C_jRq.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-C_yqaWu_.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-C1K4MCdG.js";import"./scale-CPZMofAW.js";import"./flask-conical-BDha-B50.js";import"./square-pen-D5qMHnSq.js";import"./index-qqLjDaGi.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./useTranslation-DbX1A_Ik.js";import"./triangle-alert-DDNT57gs.js";import"./x-Cz3mEQCZ.js";import"./tooltip-core-BwR_JTM_.js";import"./badge-XHxtXToI.js";const{expect:i,userEvent:I,within:a}=__STORYBOOK_MODULE_TEST__,k=[{code:"missing_density",name:"Missing density",description:"No density is stored for this ingredient.",affectedResources:[{resourceType:"ingredient",resourceId:12,resourceName:"Oat flour"}]}];function y({empty:e,dismissible:s,showDetails:b,hasDensity:h,volumeUnit:B,estimated:E,showRegenerate:T}){const g=e?[]:k;return t.jsxs("div",{className:"pf-story-data-quality-examples",children:[t.jsx(x,{disclaimers:g,dismissible:s,showDetails:b}),t.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[t.jsx("span",{children:"Oat flour — 20 mL"}),t.jsx(v,{disclaimers:g}),t.jsx(f,{hasDensity:h==="unknown"?void 0:h==="available",isVolumeUnit:B}),E&&t.jsx(D,{})]}),t.jsx(w,{show:T})]})}const mt={title:"Components/Feedback/Data Quality",component:y,subcomponents:{DisclaimerBanner:x,DisclaimerIndicator:v,EstimatedBadge:D,MissingDensityMarker:f,RegenerateHint:w},tags:["autodocs"],args:{empty:!1,dismissible:!0,showDetails:!1,hasDensity:"missing",volumeUnit:!0,estimated:!0,showRegenerate:!0},argTypes:{hasDensity:{control:"inline-radio",options:["missing","available","unknown"]}},parameters:{docs:{description:{component:"Actual disclaimer and density indicators. DisclaimerBanner accepts the backend Disclaimer[] shape, optional title/description, dismissible (default true), showDetails (default false), and optional dismissKey. With a resource key, dismissal is scoped in sessionStorage to the disclaimer fingerprint; changed resource/gaps reappear. Without a key this fixture dismisses only in memory. Empty input renders no banner/indicator. The compact indicator and estimated badge expose their tooltip by keyboard focus. MissingDensityMarker renders only when hasDensity is explicitly false AND isVolumeUnit=true; unknown never invents a warning. EstimatedBadge supports a tooltip override. RegenerateHint is informational and conditional on show, not an action. Hosts select relevant server disclaimers and own calculations/regeneration; fixtures do not certify calculated nutrition or execute AI requests. Dismissal retains the product analytics event."}}},render:e=>t.jsx(y,{...e})},r={},n={args:{showDetails:!0}},o={play:async({canvasElement:e})=>{const s=a(e);await I.click(s.getByTestId("disclaimer-banner-dismiss")),await i(s.queryByRole("alert")).not.toBeInTheDocument()}},m={args:{dismissible:!1},play:async({canvasElement:e})=>{await i(a(e).queryByTestId("disclaimer-banner-dismiss")).not.toBeInTheDocument()}},c={args:{hasDensity:"unknown"},play:async({canvasElement:e})=>{await i(a(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},p={args:{volumeUnit:!1},play:async({canvasElement:e})=>{await i(a(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},l={args:{empty:!0,estimated:!1,showRegenerate:!1,hasDensity:"available"},play:async({canvasElement:e})=>{await i(a(e).queryByRole("alert")).not.toBeInTheDocument()}},d={play:async({canvasElement:e})=>{const s=a(e).getByTestId("disclaimer-indicator");s.focus(),await i(s).toHaveFocus(),await i(s).toHaveAccessibleName()}},u={render:e=>t.jsxs("div",{className:"pf-story-stack",children:[t.jsxs("ol",{children:[t.jsx("li",{children:"Summary banner announces a server data gap."}),t.jsx("li",{children:"Optional authored detail list identifies affected resources."}),t.jsx("li",{children:"Row indicators explain local warning/estimate conditions."}),t.jsx("li",{children:"Regeneration hint remains informational; the host owns the action."})]}),t.jsx(y,{...e})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    showDetails: true
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByTestId("disclaimer-banner-dismiss"));
    await expect(c.queryByRole("alert")).not.toBeInTheDocument();
  }
}`,...o.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    dismissible: false
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByTestId("disclaimer-banner-dismiss")).not.toBeInTheDocument();
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    hasDensity: "unknown"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByTestId("missing-density-marker")).not.toBeInTheDocument();
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    volumeUnit: false
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByTestId("missing-density-marker")).not.toBeInTheDocument();
  }
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    empty: true,
    estimated: false,
    showRegenerate: false,
    hasDensity: "available"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByRole("alert")).not.toBeInTheDocument();
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const indicator = within(canvasElement).getByTestId("disclaimer-indicator");
    indicator.focus();
    await expect(indicator).toHaveFocus();
    await expect(indicator).toHaveAccessibleName();
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-story-stack">
      <ol>
        <li>Summary banner announces a server data gap.</li>
        <li>Optional authored detail list identifies affected resources.</li>
        <li>Row indicators explain local warning/estimate conditions.</li>
        <li>
          Regeneration hint remains informational; the host owns the action.
        </li>
      </ol>
      <DataQualityExample {...args} />
    </div>
}`,...u.parameters?.docs?.source}}};const ct=["Playground","Details","Dismiss","NonDismissible","UnknownDensity","MassUnit","Empty","KeyboardIndicator","Anatomy"];export{u as Anatomy,n as Details,o as Dismiss,l as Empty,d as KeyboardIndicator,p as MassUnit,m as NonDismissible,r as Playground,c as UnknownDensity,ct as __namedExportsOrder,mt as default};

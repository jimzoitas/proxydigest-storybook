import{j as t}from"./iframe-C26-25S-.js";/* empty css                      */import{R as w,M as f,E as D,D as v,a as x}from"./RegenerateHint-CMP-GnWY.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CK6v3UKB.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CTmp0wnp.js";import"./useRender-DhpR4-Xb.js";import"./useRenderElement-Bm0Spjix.js";import"./Indicator-adZELI3Z.js";import"./cn-a2cGjBH1.js";import"./Button-wRmx7Bnl.js";import"./useButton-DODLIvun.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CKDWqpnr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CDQkQLRR.js";import"./createLucideIcon-BtPp-p-H.js";import"./Typography-ops2NqMV.js";import"./tooltip-C05b8qS0.js";/* empty css                 */import"./overlay-anchored-DGthtrpO.js";import"./numeric-defaults-ob1_9KxY.js";import"./TooltipProvider-BmFvoOQt.js";import"./ReactStore-lNGq8udD.js";import"./index-ChId7KgD.js";import"./index-CV_IvwH7.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BLBVi0mF.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D3foNAjU.js";import"./with-selector-D4jrwbVf.js";import"./FloatingRootStore-DGbcl4R9.js";import"./useOpenChangeComplete-Cdk28yVx.js";import"./useAnimationFrame-DpF_DIsc.js";import"./useOnMount-m9N4V7MD.js";import"./useTimeout-Bf5Ku9b_.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DsJN3Gdf.js";import"./store-CxpBFY_L.js";import"./useValueAsRef-CQ53fQKp.js";import"./useBaseUiId-BhyGBUEF.js";import"./safePolygon-DKKTdDw6.js";import"./useFocus-CCW9dUTH.js";import"./usePopupHandleStore-BRBRNZC0.js";import"./FloatingPortalLite-QZEqohYk.js";import"./usePositioner-uy14dF2G.js";import"./DirectionContext-DF00JtNq.js";import"./as-child-button-BqIijyNZ.js";import"./overlay-events-lfAo4V2C.js";/* empty css                            */import"./PopoverPopup-ClUFKlqy.js";import"./useTriggerFocusGuards-DfUAJznC.js";import"./useOpenInteractionType-DOGAOsvS.js";import"./useValueChanged-fO7LCXOJ.js";import"./inertValue-CIqXI5IG.js";import"./useTriggerSwitchTransition-DM0XpBK7.js";import"./useAnchoredPopupScrollLock-B5q0irJ2.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Depe-loo.js";import"./PreviewCardPopup-z-kjnG-x.js";import"./use-group-length-4rmbnc7w.js";import"./index-C6spud9v.js";import"./trackPosthogEvent-BInGlEfo.js";import"./store-EnALP4n4.js";import"./index-BQtWxsvZ.js";import"./helpers-DISvDCfW.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-ChracmS2.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CDUNHdDK.js";import"./scale-Du44oX9j.js";import"./flask-conical-qiabj7Tt.js";import"./square-pen-Bhw1fKXz.js";import"./index-DUrSGwjP.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./useTranslation-BzgaWrW_.js";import"./triangle-alert-D2NrKc98.js";import"./x-DlDi-k_0.js";import"./tooltip-core-QwIJyKSO.js";import"./badge-D4ddci2X.js";const{expect:i,userEvent:I,within:a}=__STORYBOOK_MODULE_TEST__,k=[{code:"missing_density",name:"Missing density",description:"No density is stored for this ingredient.",affectedResources:[{resourceType:"ingredient",resourceId:12,resourceName:"Oat flour"}]}];function y({empty:e,dismissible:s,showDetails:b,hasDensity:h,volumeUnit:B,estimated:E,showRegenerate:T}){const g=e?[]:k;return t.jsxs("div",{className:"pf-story-data-quality-examples",children:[t.jsx(x,{disclaimers:g,dismissible:s,showDetails:b}),t.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[t.jsx("span",{children:"Oat flour — 20 mL"}),t.jsx(v,{disclaimers:g}),t.jsx(f,{hasDensity:h==="unknown"?void 0:h==="available",isVolumeUnit:B}),E&&t.jsx(D,{})]}),t.jsx(w,{show:T})]})}const mt={title:"Components/Feedback/Data Quality",component:y,subcomponents:{DisclaimerBanner:x,DisclaimerIndicator:v,EstimatedBadge:D,MissingDensityMarker:f,RegenerateHint:w},tags:["autodocs"],args:{empty:!1,dismissible:!0,showDetails:!1,hasDensity:"missing",volumeUnit:!0,estimated:!0,showRegenerate:!0},argTypes:{hasDensity:{control:"inline-radio",options:["missing","available","unknown"]}},parameters:{docs:{description:{component:"Actual disclaimer and density indicators. DisclaimerBanner accepts the backend Disclaimer[] shape, optional title/description, dismissible (default true), showDetails (default false), and optional dismissKey. With a resource key, dismissal is scoped in sessionStorage to the disclaimer fingerprint; changed resource/gaps reappear. Without a key this fixture dismisses only in memory. Empty input renders no banner/indicator. The compact indicator and estimated badge expose their tooltip by keyboard focus. MissingDensityMarker renders only when hasDensity is explicitly false AND isVolumeUnit=true; unknown never invents a warning. EstimatedBadge supports a tooltip override. RegenerateHint is informational and conditional on show, not an action. Hosts select relevant server disclaimers and own calculations/regeneration; fixtures do not certify calculated nutrition or execute AI requests. Dismissal retains the product analytics event."}}},render:e=>t.jsx(y,{...e})},r={},n={args:{showDetails:!0}},o={play:async({canvasElement:e})=>{const s=a(e);await I.click(s.getByTestId("disclaimer-banner-dismiss")),await i(s.queryByRole("alert")).not.toBeInTheDocument()}},m={args:{dismissible:!1},play:async({canvasElement:e})=>{await i(a(e).queryByTestId("disclaimer-banner-dismiss")).not.toBeInTheDocument()}},c={args:{hasDensity:"unknown"},play:async({canvasElement:e})=>{await i(a(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},p={args:{volumeUnit:!1},play:async({canvasElement:e})=>{await i(a(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},l={args:{empty:!0,estimated:!1,showRegenerate:!1,hasDensity:"available"},play:async({canvasElement:e})=>{await i(a(e).queryByRole("alert")).not.toBeInTheDocument()}},d={play:async({canvasElement:e})=>{const s=a(e).getByTestId("disclaimer-indicator");s.focus(),await i(s).toHaveFocus(),await i(s).toHaveAccessibleName()}},u={render:e=>t.jsxs("div",{className:"pf-story-stack",children:[t.jsxs("ol",{children:[t.jsx("li",{children:"Summary banner announces a server data gap."}),t.jsx("li",{children:"Optional authored detail list identifies affected resources."}),t.jsx("li",{children:"Row indicators explain local warning/estimate conditions."}),t.jsx("li",{children:"Regeneration hint remains informational; the host owns the action."})]}),t.jsx(y,{...e})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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

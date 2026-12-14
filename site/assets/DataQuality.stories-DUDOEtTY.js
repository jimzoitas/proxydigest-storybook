import{j as t}from"./iframe-i6MhiFmr.js";/* empty css                      */import{R as w,M as f,E as D,D as v,a as x}from"./RegenerateHint-DJhxLA_6.js";import"./preload-helper-PPVm8Dsz.js";import"./button-dzeQZHm3.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DrluBz35.js";import"./useRender-CryY0McL.js";import"./useRenderElement-DEUxJ01l.js";import"./Indicator-Dir_0xgS.js";import"./cn-a2cGjBH1.js";import"./Button-BefzQ3lt.js";import"./useButton-I8cm330z.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-qt-2j0HM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CXdxXfFv.js";import"./createLucideIcon-B0jLMITO.js";import"./Typography-BxpSwpCJ.js";import"./tooltip-D9tDevAd.js";/* empty css                 */import"./overlay-anchored-DMHKYXJY.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-BeSksmg8.js";import"./ReactStore-n0eYyWf3.js";import"./index-BAMbBy-A.js";import"./index-C-_TaBGm.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-SzwBIZPd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BofqVeyE.js";import"./with-selector-CUMX5_9m.js";import"./FloatingRootStore-CwOAcSS5.js";import"./useOpenChangeComplete-DODbWNlg.js";import"./useAnimationFrame-BbYp5k4A.js";import"./useOnMount-B3WsoRBk.js";import"./useTimeout-COJ1QIy3.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BNVEEc9Q.js";import"./store-D7AvrXKW.js";import"./useValueAsRef-BWz2dVya.js";import"./useBaseUiId-CQxdFwWv.js";import"./safePolygon-I8aT1HhO.js";import"./useFocus-C80RStvH.js";import"./usePopupHandleStore-CNF1s_tK.js";import"./FloatingPortalLite-CHGyyRED.js";import"./usePositioner-BWPf2C92.js";import"./DirectionContext-DA4HGf3-.js";import"./as-child-button-imGat_Ga.js";import"./overlay-events-D4KwljgR.js";/* empty css                            */import"./PopoverPopup-4CjT94h2.js";import"./useTriggerFocusGuards-QgB_khAp.js";import"./useOpenInteractionType-D5Ip4UbL.js";import"./useValueChanged-C9B2t9SU.js";import"./inertValue-B9C81SgQ.js";import"./useTriggerSwitchTransition-CpbNz1ZG.js";import"./useAnchoredPopupScrollLock-IQmdn-T0.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Citmf9SN.js";import"./PreviewCardPopup-Dfz2Fhpo.js";import"./use-group-length-adssTbQP.js";import"./index-C6spud9v.js";import"./trackPosthogEvent-BbBUiuNv.js";import"./store-DaZrRRtq.js";import"./index-BQtWxsvZ.js";import"./helpers-BJFQKC6A.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CJPRuB1_.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-tyjV7OpA.js";import"./scale-BmkN4LYO.js";import"./flask-conical-T_P_kRbu.js";import"./square-pen-CSRO8n8f.js";import"./index-QnSjQPts.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./useTranslation-CZ6RVEXY.js";import"./triangle-alert-DFbPIObC.js";import"./x-CCNNFnel.js";import"./tooltip-core-BnQi2lKC.js";import"./badge-Bft1ywhU.js";const{expect:i,userEvent:I,within:a}=__STORYBOOK_MODULE_TEST__,k=[{code:"missing_density",name:"Missing density",description:"No density is stored for this ingredient.",affectedResources:[{resourceType:"ingredient",resourceId:12,resourceName:"Oat flour"}]}];function y({empty:e,dismissible:s,showDetails:b,hasDensity:h,volumeUnit:B,estimated:E,showRegenerate:T}){const g=e?[]:k;return t.jsxs("div",{className:"pf-story-data-quality-examples",children:[t.jsx(x,{disclaimers:g,dismissible:s,showDetails:b}),t.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[t.jsx("span",{children:"Oat flour — 20 mL"}),t.jsx(v,{disclaimers:g}),t.jsx(f,{hasDensity:h==="unknown"?void 0:h==="available",isVolumeUnit:B}),E&&t.jsx(D,{})]}),t.jsx(w,{show:T})]})}const mt={title:"Components/Feedback/Data Quality",component:y,subcomponents:{DisclaimerBanner:x,DisclaimerIndicator:v,EstimatedBadge:D,MissingDensityMarker:f,RegenerateHint:w},tags:["autodocs"],args:{empty:!1,dismissible:!0,showDetails:!1,hasDensity:"missing",volumeUnit:!0,estimated:!0,showRegenerate:!0},argTypes:{hasDensity:{control:"inline-radio",options:["missing","available","unknown"]}},parameters:{docs:{description:{component:"Actual disclaimer and density indicators. DisclaimerBanner accepts the backend Disclaimer[] shape, optional title/description, dismissible (default true), showDetails (default false), and optional dismissKey. With a resource key, dismissal is scoped in sessionStorage to the disclaimer fingerprint; changed resource/gaps reappear. Without a key this fixture dismisses only in memory. Empty input renders no banner/indicator. The compact indicator and estimated badge expose their tooltip by keyboard focus. MissingDensityMarker renders only when hasDensity is explicitly false AND isVolumeUnit=true; unknown never invents a warning. EstimatedBadge supports a tooltip override. RegenerateHint is informational and conditional on show, not an action. Hosts select relevant server disclaimers and own calculations/regeneration; fixtures do not certify calculated nutrition or execute AI requests. Dismissal retains the product analytics event."}}},render:e=>t.jsx(y,{...e})},r={},n={args:{showDetails:!0}},o={play:async({canvasElement:e})=>{const s=a(e);await I.click(s.getByTestId("disclaimer-banner-dismiss")),await i(s.queryByRole("alert")).not.toBeInTheDocument()}},m={args:{dismissible:!1},play:async({canvasElement:e})=>{await i(a(e).queryByTestId("disclaimer-banner-dismiss")).not.toBeInTheDocument()}},c={args:{hasDensity:"unknown"},play:async({canvasElement:e})=>{await i(a(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},p={args:{volumeUnit:!1},play:async({canvasElement:e})=>{await i(a(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},l={args:{empty:!0,estimated:!1,showRegenerate:!1,hasDensity:"available"},play:async({canvasElement:e})=>{await i(a(e).queryByRole("alert")).not.toBeInTheDocument()}},d={play:async({canvasElement:e})=>{const s=a(e).getByTestId("disclaimer-indicator");s.focus(),await i(s).toHaveFocus(),await i(s).toHaveAccessibleName()}},u={render:e=>t.jsxs("div",{className:"pf-story-stack",children:[t.jsxs("ol",{children:[t.jsx("li",{children:"Summary banner announces a server data gap."}),t.jsx("li",{children:"Optional authored detail list identifies affected resources."}),t.jsx("li",{children:"Row indicators explain local warning/estimate conditions."}),t.jsx("li",{children:"Regeneration hint remains informational; the host owns the action."})]}),t.jsx(y,{...e})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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

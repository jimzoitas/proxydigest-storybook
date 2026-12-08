import{j as t}from"./iframe-BpxSNXQT.js";/* empty css                      */import{R as w,M as f,E as D,D as v,a as x}from"./RegenerateHint-CoqsLSuJ.js";import"./preload-helper-PPVm8Dsz.js";import"./button-l06hDKog.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BfVraWn5.js";import"./useRender-Dw_dWoCy.js";import"./useRenderElement-CGZ87hWy.js";import"./Indicator-DBNcB3hx.js";import"./cn-a2cGjBH1.js";import"./Button-DRGRZgJt.js";import"./useButton-DFnQYdAn.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BJw6S96n.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-y2Q1si9w.js";import"./createLucideIcon-BylC0M_6.js";import"./Typography-DyBK1T1O.js";import"./tooltip-WnyUsUF-.js";/* empty css                 */import"./overlay-anchored-B-_8F0xh.js";import"./numeric-defaults-BpAJhb5R.js";import"./TooltipProvider-5orTJ1ZA.js";import"./ReactStore-Buf1Tid8.js";import"./index-DmhWoqyk.js";import"./index-m89MAQQK.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C0n-s-0x.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DSEutR6f.js";import"./with-selector-BgzkUca2.js";import"./FloatingRootStore-CoqoZcJf.js";import"./useOpenChangeComplete-CZh81ZkJ.js";import"./useAnimationFrame-Bli3zfnv.js";import"./useOnMount-C5ZXo0Bq.js";import"./useTimeout-CsJyzOQ2.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BKLD2Kqr.js";import"./store-Cj29hcZT.js";import"./useValueAsRef-dOjnuUFR.js";import"./useBaseUiId-_JTArf0L.js";import"./safePolygon-Dn8OyZ-c.js";import"./useFocus-BK5dQJaL.js";import"./usePopupHandleStore-DTUnkvuR.js";import"./FloatingPortalLite-oh7qJayn.js";import"./usePositioner-DqwQV4rT.js";import"./DirectionContext-B4RKPy2U.js";import"./as-child-button-CTP-7PDq.js";import"./overlay-events-BHlGXUuM.js";/* empty css                            */import"./PopoverPopup-RHy2kXSo.js";import"./useTriggerFocusGuards-DhWiZq5m.js";import"./useOpenInteractionType-DFOpZIGY.js";import"./useValueChanged-CdUjMCT8.js";import"./inertValue-Brx5O4FU.js";import"./useTriggerSwitchTransition-DKLYcWpy.js";import"./useAnchoredPopupScrollLock-DtKRXKc_.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CPKIbBWt.js";import"./PreviewCardPopup-CFLAPaWZ.js";import"./use-group-length-waUaL0Mk.js";import"./index-C6spud9v.js";import"./trackPosthogEvent-D7JGl_Zw.js";import"./store-DnxXouI-.js";import"./index-BQtWxsvZ.js";import"./helpers-CK8CzR2L.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-Bl8Veugb.js";import"./schemas-C5jySIcZ.js";import"./scale-CN11RSCD.js";import"./flask-conical-WQFZmGuv.js";import"./square-pen-BprX99st.js";import"./index-DT5g1OOx.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./useTranslation-CN1HLCgM.js";import"./triangle-alert-CHrSiPG3.js";import"./x-VbXfY3CF.js";import"./tooltip-core-D6z4hcUa.js";import"./badge-CRy917Ag.js";const{expect:a,userEvent:I,within:i}=__STORYBOOK_MODULE_TEST__,k=[{code:"missing_density",name:"Missing density",description:"No density is stored for this ingredient.",affectedResources:[{resourceType:"ingredient",resourceId:12,resourceName:"Oat flour"}]}];function y({empty:e,dismissible:s,showDetails:b,hasDensity:h,volumeUnit:B,estimated:E,showRegenerate:T}){const g=e?[]:k;return t.jsxs("div",{className:"pf-story-data-quality-examples",children:[t.jsx(x,{disclaimers:g,dismissible:s,showDetails:b}),t.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[t.jsx("span",{children:"Oat flour — 20 mL"}),t.jsx(v,{disclaimers:g}),t.jsx(f,{hasDensity:h==="unknown"?void 0:h==="available",isVolumeUnit:B}),E&&t.jsx(D,{})]}),t.jsx(w,{show:T})]})}const nt={title:"Components/Feedback/Data Quality",component:y,subcomponents:{DisclaimerBanner:x,DisclaimerIndicator:v,EstimatedBadge:D,MissingDensityMarker:f,RegenerateHint:w},tags:["autodocs"],args:{empty:!1,dismissible:!0,showDetails:!1,hasDensity:"missing",volumeUnit:!0,estimated:!0,showRegenerate:!0},argTypes:{hasDensity:{control:"inline-radio",options:["missing","available","unknown"]}},parameters:{docs:{description:{component:"Actual disclaimer and density indicators. DisclaimerBanner accepts the backend Disclaimer[] shape, optional title/description, dismissible (default true), showDetails (default false), and optional dismissKey. With a resource key, dismissal is scoped in sessionStorage to the disclaimer fingerprint; changed resource/gaps reappear. Without a key this fixture dismisses only in memory. Empty input renders no banner/indicator. The compact indicator and estimated badge expose their tooltip by keyboard focus. MissingDensityMarker renders only when hasDensity is explicitly false AND isVolumeUnit=true; unknown never invents a warning. EstimatedBadge supports a tooltip override. RegenerateHint is informational and conditional on show, not an action. Hosts select relevant server disclaimers and own calculations/regeneration; fixtures do not certify calculated nutrition or execute AI requests. Dismissal retains the product analytics event."}}},render:e=>t.jsx(y,{...e})},r={},n={args:{showDetails:!0}},o={play:async({canvasElement:e})=>{const s=i(e);await I.click(s.getByTestId("disclaimer-banner-dismiss")),await a(s.queryByRole("alert")).not.toBeInTheDocument()}},m={args:{dismissible:!1},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("disclaimer-banner-dismiss")).not.toBeInTheDocument()}},c={args:{hasDensity:"unknown"},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},p={args:{volumeUnit:!1},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},l={args:{empty:!0,estimated:!1,showRegenerate:!1,hasDensity:"available"},play:async({canvasElement:e})=>{await a(i(e).queryByRole("alert")).not.toBeInTheDocument()}},d={play:async({canvasElement:e})=>{const s=i(e).getByTestId("disclaimer-indicator");s.focus(),await a(s).toHaveFocus(),await a(s).toHaveAccessibleName()}},u={render:e=>t.jsxs("div",{className:"pf-story-stack",children:[t.jsxs("ol",{children:[t.jsx("li",{children:"Summary banner announces a server data gap."}),t.jsx("li",{children:"Optional authored detail list identifies affected resources."}),t.jsx("li",{children:"Row indicators explain local warning/estimate conditions."}),t.jsx("li",{children:"Regeneration hint remains informational; the host owns the action."})]}),t.jsx(y,{...e})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};const ot=["Playground","Details","Dismiss","NonDismissible","UnknownDensity","MassUnit","Empty","KeyboardIndicator","Anatomy"];export{u as Anatomy,n as Details,o as Dismiss,l as Empty,d as KeyboardIndicator,p as MassUnit,m as NonDismissible,r as Playground,c as UnknownDensity,ot as __namedExportsOrder,nt as default};

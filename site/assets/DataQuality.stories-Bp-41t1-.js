import{j as t}from"./iframe-BOEnA8gr.js";/* empty css                      */import{R as w,M as f,E as D,D as v,a as x}from"./RegenerateHint-CqDmaUxM.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CFeJ3c8u.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BS3ZGA8M.js";import"./useRender-DJHiO6IK.js";import"./useRenderElement-h5BbapaA.js";import"./Indicator-05eWfMhY.js";import"./cn-a2cGjBH1.js";import"./Button-Jk_NCISu.js";import"./useButton-DZ9vHv8Z.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D73OTnL2.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-i4Tdq9sB.js";import"./createLucideIcon-DMGx33rr.js";import"./Typography-BWOr5O72.js";import"./tooltip-BrL4oC4B.js";/* empty css                 */import"./overlay-anchored-DmJq4NJm.js";import"./numeric-defaults-BpAJhb5R.js";import"./TooltipProvider-BWRzSlyJ.js";import"./ReactStore-DfZQdiRv.js";import"./index-DYEBjiZI.js";import"./index-i-IDP5Na.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DZtQRUWM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CNLsn1mY.js";import"./with-selector-CWrHTtvp.js";import"./FloatingRootStore-BKFnX7Y7.js";import"./useOpenChangeComplete-BjDIEvIK.js";import"./useAnimationFrame-BdnlagbB.js";import"./useOnMount-BAzAr9FD.js";import"./useTimeout-CnkQ_kE5.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DLmpZHM4.js";import"./store-DKGUahIN.js";import"./useValueAsRef-DRlxwPWy.js";import"./useBaseUiId-DnvgBz_F.js";import"./safePolygon-DAVi2MpB.js";import"./useFocus-AHB-Mrul.js";import"./usePopupHandleStore-DOF_4U4k.js";import"./FloatingPortalLite-CtunEH4o.js";import"./usePositioner-CWU_wSfq.js";import"./DirectionContext-CYXgUp6p.js";import"./as-child-button-DUyBrpn_.js";import"./overlay-events-8sfj5F6A.js";/* empty css                            */import"./PopoverPopup-D8T26ktx.js";import"./useTriggerFocusGuards-DPlAbW1e.js";import"./useOpenInteractionType-hXqyQp1l.js";import"./useValueChanged-C9zMJjVu.js";import"./inertValue-DYuFePXx.js";import"./useTriggerSwitchTransition-BERzQFvQ.js";import"./useAnchoredPopupScrollLock-rzDUO21t.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BCULaBA8.js";import"./PreviewCardPopup-Bzdtx-xc.js";import"./use-group-length-C56Ny6CO.js";import"./index-C6spud9v.js";import"./trackPosthogEvent-zI7gNDD6.js";import"./store-CciDHD-F.js";import"./index-BQtWxsvZ.js";import"./helpers-1tBga81r.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-BwtnLcFw.js";import"./schemas-C5jySIcZ.js";import"./scale-Beq_x4gI.js";import"./flask-conical-B8B_WVfP.js";import"./square-pen-Bpw2213w.js";import"./index-DyGvQKTP.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./useTranslation-LFNquzw6.js";import"./triangle-alert-CpY0GPPP.js";import"./x-BpE6lfdF.js";import"./tooltip-core-Nu3aQlGW.js";import"./badge-DjU1vMhH.js";const{expect:a,userEvent:I,within:i}=__STORYBOOK_MODULE_TEST__,k=[{code:"missing_density",name:"Missing density",description:"No density is stored for this ingredient.",affectedResources:[{resourceType:"ingredient",resourceId:12,resourceName:"Oat flour"}]}];function y({empty:e,dismissible:s,showDetails:b,hasDensity:h,volumeUnit:B,estimated:E,showRegenerate:T}){const g=e?[]:k;return t.jsxs("div",{className:"pf-story-data-quality-examples",children:[t.jsx(x,{disclaimers:g,dismissible:s,showDetails:b}),t.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[t.jsx("span",{children:"Oat flour — 20 mL"}),t.jsx(v,{disclaimers:g}),t.jsx(f,{hasDensity:h==="unknown"?void 0:h==="available",isVolumeUnit:B}),E&&t.jsx(D,{})]}),t.jsx(w,{show:T})]})}const nt={title:"Components/Feedback/Data Quality",component:y,subcomponents:{DisclaimerBanner:x,DisclaimerIndicator:v,EstimatedBadge:D,MissingDensityMarker:f,RegenerateHint:w},tags:["autodocs"],args:{empty:!1,dismissible:!0,showDetails:!1,hasDensity:"missing",volumeUnit:!0,estimated:!0,showRegenerate:!0},argTypes:{hasDensity:{control:"inline-radio",options:["missing","available","unknown"]}},parameters:{docs:{description:{component:"Actual disclaimer and density indicators. DisclaimerBanner accepts the backend Disclaimer[] shape, optional title/description, dismissible (default true), showDetails (default false), and optional dismissKey. With a resource key, dismissal is scoped in sessionStorage to the disclaimer fingerprint; changed resource/gaps reappear. Without a key this fixture dismisses only in memory. Empty input renders no banner/indicator. The compact indicator and estimated badge expose their tooltip by keyboard focus. MissingDensityMarker renders only when hasDensity is explicitly false AND isVolumeUnit=true; unknown never invents a warning. EstimatedBadge supports a tooltip override. RegenerateHint is informational and conditional on show, not an action. Hosts select relevant server disclaimers and own calculations/regeneration; fixtures do not certify calculated nutrition or execute AI requests. Dismissal retains the product analytics event."}}},render:e=>t.jsx(y,{...e})},r={},n={args:{showDetails:!0}},o={play:async({canvasElement:e})=>{const s=i(e);await I.click(s.getByTestId("disclaimer-banner-dismiss")),await a(s.queryByRole("alert")).not.toBeInTheDocument()}},m={args:{dismissible:!1},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("disclaimer-banner-dismiss")).not.toBeInTheDocument()}},c={args:{hasDensity:"unknown"},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},p={args:{volumeUnit:!1},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},l={args:{empty:!0,estimated:!1,showRegenerate:!1,hasDensity:"available"},play:async({canvasElement:e})=>{await a(i(e).queryByRole("alert")).not.toBeInTheDocument()}},d={play:async({canvasElement:e})=>{const s=i(e).getByTestId("disclaimer-indicator");s.focus(),await a(s).toHaveFocus(),await a(s).toHaveAccessibleName()}},u={render:e=>t.jsxs("div",{className:"pf-story-stack",children:[t.jsxs("ol",{children:[t.jsx("li",{children:"Summary banner announces a server data gap."}),t.jsx("li",{children:"Optional authored detail list identifies affected resources."}),t.jsx("li",{children:"Row indicators explain local warning/estimate conditions."}),t.jsx("li",{children:"Regeneration hint remains informational; the host owns the action."})]}),t.jsx(y,{...e})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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

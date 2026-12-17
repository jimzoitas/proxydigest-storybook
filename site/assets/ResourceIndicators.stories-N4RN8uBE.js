import{j as e}from"./iframe-rrSocka_.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-DSqk5mCk.js";import{P as l}from"./PermissionIcons-D6SRC01X.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-BFlqUMzm.js";import"./tooltip-lyCUVTxn.js";/* empty css                 */import"./overlay-anchored-Dyodlhcn.js";import"./numeric-defaults-C4vUe1JI.js";import"./slot-CXsBT-f0.js";import"./useRender-1-w79iKS.js";import"./useRenderElement-BFObgOOW.js";import"./TooltipProvider-CFi8OVn8.js";import"./ReactStore-Bh0GOZ_3.js";import"./index-DIg7h-xP.js";import"./index-C3GEyLXd.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CICH0yrE.js";import"./useIsoLayoutEffect-CE65v6or.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C_bCtbBT.js";import"./with-selector-gC4nVrun.js";import"./FloatingRootStore-BJuPvnf1.js";import"./useOpenChangeComplete-hWzgIg0q.js";import"./useAnimationFrame-CN0VQa6R.js";import"./useOnMount-BZTwmXZB.js";import"./useTimeout-DENFLKEO.js";import"./useTransitionStatus-DdDUYgeE.js";import"./store-BNNKjPVJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DiRETjf5.js";import"./useBaseUiId-DeD9fSln.js";import"./safePolygon-71G7SXed.js";import"./useFocus-J-86Ycvi.js";import"./usePopupHandleStore-Dt8T1uC-.js";import"./FloatingPortalLite-AbTqXInH.js";import"./usePositioner-CxiHcXbI.js";import"./DirectionContext-uCzQZ_cT.js";import"./as-child-button-uNlhXTou.js";import"./overlay-events-BHZAyOyB.js";/* empty css                            */import"./PopoverPopup-Bm_25eon.js";import"./useButton-DwAMj3wM.js";import"./useTriggerFocusGuards-CSXvLRNd.js";import"./useOpenInteractionType-Biqa_lGn.js";import"./useValueChanged-BCidX2_9.js";import"./inertValue-vsbZtLiv.js";import"./useTriggerSwitchTransition-bZpocPRi.js";import"./useAnchoredPopupScrollLock-vpyl6Xjt.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BfRJLu0u.js";import"./PreviewCardPopup-BhrPhplp.js";import"./use-group-length-B_vYspnT.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-CsXokMoD.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./globe-DNhZ14Bx.js";import"./createLucideIcon-BRKMT2FJ.js";import"./factory-We0quku3.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-CWsoeq8L.js";import"./user-star-DHXunMu_.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const qe={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    source: "organization",
    role: "viewer"
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    role: "manager"
  }
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    source: "unknown",
    role: "unknown"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelector('[tabindex="0"]')).not.toBeInTheDocument();
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const marker = within(canvasElement).getByLabelText("Proxy equipment");
    await expect(marker).toHaveAttribute("tabindex", "0");
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-story-stack">
      <ol>
        <li>The host supplies the resource label.</li>
        <li>A source icon identifies Proxy or organization ownership.</li>
        <li>Permission icons distinguish editing from access management.</li>
        <li>
          Focus reveals each localized explanation without triggering an action.
        </li>
      </ol>
      <ResourceIndicatorsExample {...args} />
    </div>
}`,...p.parameters?.docs?.source}}};const Ae=["Playground","Organization","AccessManager","Unknown","NamedSource","Anatomy"];export{n as AccessManager,p as Anatomy,s as NamedSource,t as Organization,i as Playground,a as Unknown,Ae as __namedExportsOrder,qe as default};

import{j as e}from"./iframe-ItAp_0GE.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-P4uql8vt.js";import{P as l}from"./PermissionIcons-j1Y9kBb3.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-CiapxCDc.js";import"./tooltip-B0yoG3Un.js";/* empty css                 */import"./overlay-anchored-DRtgPE3f.js";import"./numeric-defaults-C4vUe1JI.js";import"./slot-qFaV1TeC.js";import"./useRender-DLr0Rr56.js";import"./useRenderElement-Bn2aFjBJ.js";import"./TooltipProvider-CqPb6atu.js";import"./ReactStore-CbHnW586.js";import"./index-DwHkVX_z.js";import"./index-a1qAhn8z.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B4kE8WSv.js";import"./useIsoLayoutEffect-DDWw1Ynz.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C1vYdHk2.js";import"./with-selector-esk-vWVb.js";import"./FloatingRootStore-Do060W3j.js";import"./useOpenChangeComplete-BtmmzuBr.js";import"./useAnimationFrame-UoUDdjKj.js";import"./useOnMount-CSTIfzBV.js";import"./useTimeout-HbMWBegj.js";import"./useTransitionStatus-BRMdSh9N.js";import"./store-DfUcIsNa.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-etF0Ctre.js";import"./useBaseUiId-DJH3ehLG.js";import"./safePolygon-DH__y3s7.js";import"./useFocus-BDSWA8Ze.js";import"./usePopupHandleStore-BiblOH6t.js";import"./FloatingPortalLite-oUjcyF5U.js";import"./usePositioner-CulWJLAt.js";import"./DirectionContext-HX-vnGY-.js";import"./as-child-button-Bh4G-0DG.js";import"./overlay-events-BbqnMBMg.js";/* empty css                            */import"./PopoverPopup-DQdqp30F.js";import"./useButton-D2c_jmQQ.js";import"./useTriggerFocusGuards-fjs5z-nE.js";import"./useOpenInteractionType-YLeWiEP4.js";import"./useValueChanged-Dy7OycmT.js";import"./inertValue-__NMJ7rU.js";import"./useTriggerSwitchTransition-B-y1a6MK.js";import"./useAnchoredPopupScrollLock-BBxBpI2V.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DSw-CUQV.js";import"./PreviewCardPopup-DTQNrjUC.js";import"./use-group-length-DEDinJJL.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-Bbok2d9x.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./globe-C0rW2lkW.js";import"./createLucideIcon-DPHEKMmy.js";import"./factory-BCvwEywe.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-CPYctFyU.js";import"./user-star-D_-kdFRC.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const qe={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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

import{j as e}from"./iframe-CUHLA5n3.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-DoBmbiyR.js";import{P as l}from"./PermissionIcons-CmD8nD_q.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-C_1bISzu.js";import"./tooltip-WBLwBBF5.js";/* empty css                 */import"./overlay-anchored-CpJNjD6L.js";import"./numeric-defaults-BaDIK_fA.js";import"./slot-CCyN7NjP.js";import"./useRender-BqRDaO4H.js";import"./useRenderElement-BE7jofem.js";import"./TooltipProvider-DKVYU3eR.js";import"./ReactStore-C-0XVJ5A.js";import"./index-B-bGIMrX.js";import"./index-DPIPaQ4b.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CJH9feQU.js";import"./useIsoLayoutEffect-BO2ESdjM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-4VCqnoc_.js";import"./with-selector-CDjEsok9.js";import"./FloatingRootStore-CCYtIsYD.js";import"./useOpenChangeComplete-N5270bBx.js";import"./useAnimationFrame-BLcQDv82.js";import"./useOnMount-CY5FIaQ3.js";import"./useTimeout-DhqKD_6C.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Di8tVzIZ.js";import"./store-BeiOrnmn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BsIQv08l.js";import"./useBaseUiId-D5Z4rB7B.js";import"./safePolygon-8k7EsOXa.js";import"./useFocus-DPIb_trR.js";import"./usePopupHandleStore-B2ZbqY8z.js";import"./FloatingPortalLite-ug-csIqe.js";import"./usePositioner-B03p3FUt.js";import"./DirectionContext-CVS1QAYF.js";import"./as-child-button-Bor7Hx28.js";import"./overlay-events-CtzghA8O.js";/* empty css                            */import"./PopoverPopup-DOAPjQd4.js";import"./useButton-DXYqfqRo.js";import"./useTriggerFocusGuards-Dk1Geq9E.js";import"./useOpenInteractionType-CESq9FT8.js";import"./useValueChanged-qc7OSVBb.js";import"./inertValue-Capxxs-P.js";import"./useTriggerSwitchTransition-B5d-8pz5.js";import"./useAnchoredPopupScrollLock-UZ2OBV_7.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-F_2dbiZ6.js";import"./PreviewCardPopup-DQz3VBPA.js";import"./use-group-length-BTTaWZdx.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-CQri1cZS.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./globe-CC4aBJLZ.js";import"./createLucideIcon-DR1t2LB9.js";import"./factory-HG6AC1LT.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-Bwk8ef2J.js";import"./user-star-BQqxhn3D.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const Ae={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const Ie=["Playground","Organization","AccessManager","Unknown","NamedSource","Anatomy"];export{n as AccessManager,p as Anatomy,s as NamedSource,t as Organization,i as Playground,a as Unknown,Ie as __namedExportsOrder,Ae as default};

import{j as e}from"./iframe-DSnPVfSx.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-k0Kp-Eq0.js";import{P as l}from"./PermissionIcons-B3s5PkfT.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-BNOUmdRP.js";import"./tooltip-ewzwCHQV.js";/* empty css                 */import"./overlay-anchored-DDW_EZlw.js";import"./numeric-defaults-C4vUe1JI.js";import"./slot-CDylHYNQ.js";import"./useRender-C38QX5WF.js";import"./useRenderElement-CfUyKnMf.js";import"./TooltipProvider-0uCf0f8Z.js";import"./ReactStore-CK69uc7a.js";import"./index-BnewqLZZ.js";import"./index-C4LTS2Oy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C6ZAbonZ.js";import"./useIsoLayoutEffect-B1J1KsVg.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-W6EpYtBJ.js";import"./with-selector-CuRSG7jS.js";import"./FloatingRootStore-Diftpc_2.js";import"./useOpenChangeComplete-CUdeVdYZ.js";import"./useAnimationFrame-B8sCKFDK.js";import"./useOnMount-BD1KVWtN.js";import"./useTimeout-jwrGuEg9.js";import"./useTransitionStatus-B7dI_SmZ.js";import"./store-v-o4khLo.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DxTJ0yI-.js";import"./useBaseUiId-Cune00ej.js";import"./safePolygon-DsxamGWP.js";import"./useFocus-Cis9T_9A.js";import"./usePopupHandleStore-D0RyTGR5.js";import"./FloatingPortalLite-DNrvvzxs.js";import"./usePositioner-De1NcAfQ.js";import"./DirectionContext-DAt24B8w.js";import"./as-child-button-ZxHp7gXX.js";import"./overlay-events-BsVa1X2w.js";/* empty css                            */import"./PopoverPopup-Bh9WjanZ.js";import"./useButton-4l6fYCz0.js";import"./useTriggerFocusGuards-CyYg4WDe.js";import"./useOpenInteractionType-C89dP72C.js";import"./useValueChanged-TKkqpPbq.js";import"./inertValue-B4CLku-J.js";import"./useTriggerSwitchTransition-CUCq0Lfa.js";import"./useAnchoredPopupScrollLock-Cx7tKkS1.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B-DkIgGT.js";import"./PreviewCardPopup-0_ctm_X8.js";import"./use-group-length-LTqU8FVs.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-tBIMVDEm.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./globe-UDMQIILm.js";import"./createLucideIcon-K5xw-vBV.js";import"./factory-BZUsHkuB.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-Cmr88MYt.js";import"./user-star-Do1Dio7r.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const qe={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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

import{j as e}from"./iframe-D0xNt0SJ.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-9hQLSorn.js";import{P as l}from"./PermissionIcons-Dr_99xXs.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-kT2ycjmE.js";import"./tooltip-DW1Ms-ak.js";/* empty css                 */import"./overlay-anchored-CE20w1h1.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-D0Ack9VL.js";import"./useRender-cjxyjSJ3.js";import"./useRenderElement-D9GLNK89.js";import"./TooltipProvider-m1vHXRg0.js";import"./ReactStore-DAxdj1Np.js";import"./index-DDD7mMC-.js";import"./index-Cy9N1Age.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DmjD0NLx.js";import"./useIsoLayoutEffect-C9Op6ngM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D7PrDDmj.js";import"./with-selector-DkOoq3Nq.js";import"./FloatingRootStore-BSdvZbaU.js";import"./useOpenChangeComplete-BmQXlqEK.js";import"./useAnimationFrame-CocdTabW.js";import"./useOnMount-CfbaswBk.js";import"./useTimeout-BxdbtGE3.js";import"./useTransitionStatus-CsnvVUWz.js";import"./store-CZgHIwqD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-B-6A0nWU.js";import"./useBaseUiId-D16seD9D.js";import"./safePolygon-CbTg5juN.js";import"./useFocus-Cg5qDFwP.js";import"./usePopupHandleStore-jFTB02BH.js";import"./FloatingPortalLite-DghdrfOC.js";import"./usePositioner-kS5a9jJ9.js";import"./DirectionContext-BlAZe7wD.js";import"./as-child-button-C-bMkl1s.js";import"./overlay-events-CfSTpcEX.js";/* empty css                            */import"./PopoverPopup-CkBslgIQ.js";import"./useButton-CT0PrBrU.js";import"./useTriggerFocusGuards-C179kEnH.js";import"./useOpenInteractionType-C66DeriJ.js";import"./useValueChanged-C1GUkxA2.js";import"./inertValue-Bl_EIbOx.js";import"./useTriggerSwitchTransition-DguB0DOP.js";import"./useAnchoredPopupScrollLock-DZL5kqMK.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-X9t0CG-9.js";import"./PreviewCardPopup-DOyTicIH.js";import"./use-group-length-3zXwb3Rv.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-RsqpCHcN.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./globe-DauDig-_.js";import"./createLucideIcon-3e0SK1Ft.js";import"./factory-CqSlIh6c.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-DKbPzRib.js";import"./user-star-BFD_dbAm.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const qe={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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

import{j as e}from"./iframe-dabBkAVH.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-DpvP6R76.js";import{P as l}from"./PermissionIcons-qlvsnw7R.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-D05t6gob.js";import"./tooltip-DMp4_4aV.js";/* empty css                 */import"./overlay-anchored-BWzux67b.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-aT0xSIxP.js";import"./useRender-DX09Giy5.js";import"./useRenderElement-rc2JF_xQ.js";import"./TooltipProvider-CAOylTV4.js";import"./ReactStore-BZMU7m-I.js";import"./index-zawmmBQJ.js";import"./index--355l5Eh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CCIHeiG3.js";import"./useIsoLayoutEffect-DgfjVeCV.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CiFF1gwA.js";import"./with-selector-BJpiqjkU.js";import"./FloatingRootStore-D7gMhtP2.js";import"./useOpenChangeComplete-C0tDuRvw.js";import"./useAnimationFrame-B_NLnW7h.js";import"./useOnMount-C-SbQmne.js";import"./useTimeout-JezD2cwt.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DQB0EswQ.js";import"./store-CBU86Uma.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DJPPZLDl.js";import"./useBaseUiId-DJyKjdf_.js";import"./safePolygon-DCTuNZTd.js";import"./useFocus-BWL9Y56d.js";import"./usePopupHandleStore-C_Dx6ZfT.js";import"./FloatingPortalLite-DIfnhDis.js";import"./usePositioner-f2iH6L6-.js";import"./DirectionContext-CLyMbx6z.js";import"./as-child-button-B8FH0c0c.js";import"./overlay-events-CNet8Y6q.js";/* empty css                            */import"./PopoverPopup-BDwQg9Qo.js";import"./useButton-CMdBFZvI.js";import"./useTriggerFocusGuards-KINf7j8W.js";import"./useOpenInteractionType-Oq8xleSm.js";import"./useValueChanged-DkgwSQeh.js";import"./inertValue-BsQm4F06.js";import"./useTriggerSwitchTransition-DJuu6mYZ.js";import"./useAnchoredPopupScrollLock-BFk9gkDz.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DfgCjerw.js";import"./PreviewCardPopup-B5nqi3cV.js";import"./use-group-length-C8kIuvbP.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-DgcahrAP.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./globe-Dv6nTSaG.js";import"./createLucideIcon-X_Lnu825.js";import"./factory-Bm8bp4vc.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-DUHab8WI.js";import"./user-star-DLel68nb.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const Ae={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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

import{j as e}from"./iframe-mtHtdsXJ.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-B8ovpfrT.js";import{P as l}from"./PermissionIcons-Bie9g0yw.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-DUZFtpkq.js";import"./tooltip-CAtaI62C.js";/* empty css                 */import"./overlay-anchored-DUNX1rP3.js";import"./numeric-defaults-Vreoz46H.js";import"./slot-DxVSX4H1.js";import"./useRender-CZhf_Pj2.js";import"./useRenderElement-CNACO8ma.js";import"./TooltipProvider-BYGhDwWG.js";import"./ReactStore-Cix9Tpzl.js";import"./index-B8_-sI8r.js";import"./index-BsFdiCrY.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BfwX6fKt.js";import"./useIsoLayoutEffect-YOPPLn9D.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DBQiYVwq.js";import"./with-selector-BNN59UGf.js";import"./FloatingRootStore-CHjlzIL0.js";import"./useOpenChangeComplete-C5r8E8XR.js";import"./useAnimationFrame-B2byNj0p.js";import"./useOnMount-D3QEy1OR.js";import"./useTimeout-CL5bejsV.js";import"./useTransitionStatus-qXnLxg8m.js";import"./store-D1DelQVc.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-zMMU7e3a.js";import"./useBaseUiId-DFsSg9c9.js";import"./safePolygon-Dy8DuzC2.js";import"./useFocus-CPCLfQL7.js";import"./usePopupHandleStore-Douzqjkk.js";import"./FloatingPortalLite-CpuN0H3q.js";import"./usePositioner-C7LP9EJZ.js";import"./DirectionContext-C369W_R3.js";import"./as-child-button-CKFJmVMV.js";import"./overlay-events-BEEhIRml.js";/* empty css                            */import"./PopoverPopup-BdxT9SwK.js";import"./useButton-BMxMO9DA.js";import"./useTriggerFocusGuards-CZypFj49.js";import"./useOpenInteractionType-DKpwBdLH.js";import"./useValueChanged-BUCZfVAV.js";import"./inertValue-BwiYVyb-.js";import"./useTriggerSwitchTransition-DMjktNG-.js";import"./useAnchoredPopupScrollLock-Bfi8yvfR.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CGuRDf3D.js";import"./PreviewCardPopup-CwvhcLsm.js";import"./use-group-length-B9zd2cd9.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-BFKwA9dR.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./globe-CYCw2T7d.js";import"./createLucideIcon-n-x7EfcM.js";import"./factory-Bo8-H11L.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-HISM1idW.js";import"./user-star-1BE3JQxh.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const qe={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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

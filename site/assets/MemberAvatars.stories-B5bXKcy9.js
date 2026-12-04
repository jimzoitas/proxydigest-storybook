import{j as r}from"./iframe-Drn7hyHy.js";/* empty css                      */import{M as v}from"./MemberAvatars-p8I7oW6g.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-DiayYBSE.js";import"./avatar-BgfXnkm3.js";import"./slot-C2We7RL-.js";import"./useRender-B4gyvpTx.js";import"./useRenderElement-Bg0k3Fo8.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./AvatarFallback-TYfqzyr0.js";import"./useTimeout-DllDLusv.js";import"./useOnMount-B0erdX5F.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useIsoLayoutEffect-BxfORxBT.js";import"./useOpenChangeComplete-DX24TP8j.js";import"./index-B5tH0gcg.js";import"./index-DnZfYlZZ.js";import"./useAnimationFrame-DjvwBZtr.js";import"./useTransitionStatus-eNBFq3yi.js";import"./tooltip-C0uSpsvI.js";/* empty css                 */import"./overlay-anchored-H0lza-n9.js";import"./TooltipProvider-DbK2Wj7L.js";import"./ReactStore-C9CS-M-B.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C2xs1faM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DWSxy1h6.js";import"./with-selector--Ab7C_OP.js";import"./FloatingRootStore-DL_sGpmT.js";import"./element-BwB3TpQJ.js";import"./store-NsX_HItp.js";import"./useValueAsRef-BeL2Wele.js";import"./useBaseUiId-BsoioPR9.js";import"./safePolygon-Lsx_vXUk.js";import"./useFocus-DRRW8BMv.js";import"./usePopupHandleStore-DAlqlCQl.js";import"./FloatingPortalLite-Buc1yqO5.js";import"./usePositioner-BOXwaOPz.js";import"./DirectionContext-C0qGcAYo.js";import"./as-child-button-D4T9mz-I.js";import"./overlay-events-CYr_3mVn.js";/* empty css                            */import"./PopoverPopup-CMe7pn-k.js";import"./useButton-DlXV7hyX.js";import"./useTriggerFocusGuards-DZwVFKja.js";import"./useOpenInteractionType-CkuY8Etk.js";import"./useValueChanged-CGqJW5GD.js";import"./inertValue-B_C88sW4.js";import"./useTriggerSwitchTransition-CZGW-74V.js";import"./useAnchoredPopupScrollLock-CjYZDKiP.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D5cudOx9.js";import"./PreviewCardPopup-D09lg3E6.js";import"./use-group-length-BOh_F-CN.js";import"./roleDisplayNames-Bi-aPMqS.js";import"./user-plus-Dn2VJL4W.js";import"./createLucideIcon-pBB3pTSO.js";import"./user-star-B1iOK1sD.js";import"./roleColors-Bo-0yU7V.js";import"./useTranslation-CVussIuC.js";const{expect:a,userEvent:d,within:y}=__STORYBOOK_MODULE_TEST__,g=[{id:"one-owner",userId:"one",userDisplayName:"Maya Chen",role:"creator"},{id:"one-editor",userId:"one",userDisplayName:"Maya Chen",role:"editor"},{id:"two",userDisplayName:"Alex Rivera",role:"editor"},{id:"three",userDisplayName:"Sam",role:"viewer"},{id:"four",role:"viewer"},{id:"five",userDisplayName:"Noor Ali",role:"viewer"}],Ee={title:"Components/Data Display/Member Avatars",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Overlapping member initials with role color and hover tooltips. Duplicate records with the same userId (or id) are combined; maxDisplay counts unique members and the overflow avatar reports the remaining count. Sizes, border and grayscale are independent options. Roles can be supplied as role strings, role arrays or roles arrays; duplicate records aggregate the normalized values before choosing the strongest role color."}}},args:{members:g,maxDisplay:3,size:"sm",showBorder:!0,grayscale:!1},argTypes:{members:{control:"object"},maxDisplay:{control:{type:"number",min:0,max:6}},size:{control:"select",options:["sm","md","lg"]},showBorder:{control:"boolean"},grayscale:{control:"boolean"},roles:{control:"object"}}},o={},s={render:t=>r.jsx("div",{className:"pf-story-spacious-stack",children:["sm","md","lg"].map(e=>r.jsxs("div",{className:"pf-story-compact-stack",children:[r.jsx("p",{className:"pf-story-body",children:e}),r.jsx(v,{...t,size:e})]},e))})},i={args:{grayscale:!0,showBorder:!1}},n={args:{maxDisplay:6}},m={args:{members:[]}},p={args:{members:[{id:"custom",userDisplayName:"Rae Park",role:"team-editor"}],roles:[{name:"Editor",value:"team-editor"}]}},c={play:async({canvasElement:t})=>{const e=y(t);await a(e.getAllByText("MC")).toHaveLength(1),await a(e.getByText("+2")).toBeVisible(),await d.hover(e.getByText("MC")),await a(await y(document.body).findByRole("tooltip")).toHaveTextContent("Maya Chen"),await d.unhover(e.getByText("MC"))}},l={args:{members:[{id:"maya-a",userId:"maya",userDisplayName:"Maya Chen",roles:["viewer","editor"]},{id:"maya-b",userId:"maya",userDisplayName:"Maya Chen",role:["admin","editor"]},{id:"alex",userDisplayName:"Alex Rivera",role:"viewer; editor"}]},play:async({canvasElement:t})=>{const e=y(t);await a(e.getAllByText("MC")).toHaveLength(1),await a(e.getByText("MC")).toHaveClass("pf-role__avatar-admin"),await a(e.getByText("AR")).toHaveClass("pf-role__avatar-edit"),await d.hover(e.getByText("MC"));const u=await y(document.body).findByRole("tooltip");await a(u).toHaveTextContent(/Maya Chen/),await a(u).toHaveTextContent(/Viewer/),await a(u).toHaveTextContent(/Editor/),await d.unhover(e.getByText("MC"))}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-story-spacious-stack">
      {(["sm", "md", "lg"] as const).map(size => <div key={size} className="pf-story-compact-stack">
          <p className="pf-story-body">{size}</p>
          <MemberAvatars {...args} size={size} />
        </div>)}
    </div>
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    grayscale: true,
    showBorder: false
  }
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    maxDisplay: 6
  }
}`,...n.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    members: []
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    members: [{
      id: "custom",
      userDisplayName: "Rae Park",
      role: "team-editor"
    }],
    roles: [{
      name: "Editor",
      value: "team-editor"
    }]
  }
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByText("MC")).toHaveLength(1);
    await expect(canvas.getByText("+2")).toBeVisible();
    await userEvent.hover(canvas.getByText("MC"));
    await expect(await within(document.body).findByRole("tooltip")).toHaveTextContent("Maya Chen");
    await userEvent.unhover(canvas.getByText("MC"));
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    members: [{
      id: "maya-a",
      userId: "maya",
      userDisplayName: "Maya Chen",
      roles: ["viewer", "editor"]
    }, {
      id: "maya-b",
      userId: "maya",
      userDisplayName: "Maya Chen",
      role: ["admin", "editor"]
    }, {
      id: "alex",
      userDisplayName: "Alex Rivera",
      role: "viewer; editor"
    }]
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByText("MC")).toHaveLength(1);
    await expect(canvas.getByText("MC")).toHaveClass("pf-role__avatar-admin");
    await expect(canvas.getByText("AR")).toHaveClass("pf-role__avatar-edit");
    await userEvent.hover(canvas.getByText("MC"));
    const tooltip = await within(document.body).findByRole("tooltip");
    await expect(tooltip).toHaveTextContent(/Maya Chen/);
    await expect(tooltip).toHaveTextContent(/Viewer/);
    await expect(tooltip).toHaveTextContent(/Editor/);
    await userEvent.unhover(canvas.getByText("MC"));
  }
}`,...l.parameters?.docs?.source}}};const He=["Playground","Sizes","GrayscaleWithoutBorder","AllMembersAndFallback","Empty","RoleDefinitions","DeduplicationAndTooltip","ArrayRolesAndDuplicateRecords"];export{n as AllMembersAndFallback,l as ArrayRolesAndDuplicateRecords,c as DeduplicationAndTooltip,m as Empty,i as GrayscaleWithoutBorder,o as Playground,p as RoleDefinitions,s as Sizes,He as __namedExportsOrder,Ee as default};

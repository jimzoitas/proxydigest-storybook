import{j as r}from"./iframe-5YWdLWvk.js";/* empty css                      */import{M as v}from"./MemberAvatars-B_d2oSnw.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-DiayYBSE.js";import"./avatar-CnDAfh5_.js";import"./slot-D7kdkUbH.js";import"./useRender-B-ACZuby.js";import"./useRenderElement-CiA_NMPE.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./AvatarFallback-Bg9j-bcX.js";import"./useTimeout-BMY9E_Wp.js";import"./useOnMount-CcTcuB5v.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useIsoLayoutEffect-MWtCHQ5H.js";import"./useOpenChangeComplete-BrcJMexk.js";import"./index-BJ1JhSrz.js";import"./index-DfiLokdj.js";import"./useAnimationFrame-CeSuFspF.js";import"./useTransitionStatus-p3pVRnCO.js";import"./tooltip-DjA2mvRV.js";/* empty css                 */import"./overlay-anchored-CqKG44XK.js";import"./TooltipProvider-DhdpxrLr.js";import"./ReactStore-CurJ96xD.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C9Am5qbz.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-C6HdrS4y.js";import"./with-selector-Dc_kpz3_.js";import"./FloatingRootStore-B4JPezn7.js";import"./element-BwB3TpQJ.js";import"./store-DxgiQMY4.js";import"./useValueAsRef-DEuQJRMF.js";import"./useBaseUiId-B34QWywP.js";import"./safePolygon-Bt-e90Qw.js";import"./useFocus-DmScLt1J.js";import"./usePopupHandleStore-DzNQsjJy.js";import"./FloatingPortalLite-CeEFf_LM.js";import"./usePositioner-8ctg2bNJ.js";import"./DirectionContext-CgDI_GKV.js";import"./as-child-button-D4GwoNgL.js";import"./overlay-events-DVrKvywc.js";/* empty css                            */import"./PopoverPopup-Cg2pjb19.js";import"./useButton-aVub1lOt.js";import"./useTriggerFocusGuards-i2LipV-q.js";import"./useOpenInteractionType-IXUfJ5Qs.js";import"./useValueChanged-BiOPoPUW.js";import"./inertValue-CIZECjDm.js";import"./useTriggerSwitchTransition-y5nxORA9.js";import"./useAnchoredPopupScrollLock-Bq8DE9z7.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BW3w_SqO.js";import"./PreviewCardPopup-DVrJV-V6.js";import"./use-group-length-DZkNx704.js";import"./roleDisplayNames-CCRqx7iq.js";import"./user-plus-Du4ozfGl.js";import"./createLucideIcon-B7TwRUtu.js";import"./user-star-CmKSVly_.js";import"./roleColors-Bo-0yU7V.js";import"./useTranslation-DR4W0xqz.js";const{expect:a,userEvent:d,within:y}=__STORYBOOK_MODULE_TEST__,g=[{id:"one-owner",userId:"one",userDisplayName:"Maya Chen",role:"creator"},{id:"one-editor",userId:"one",userDisplayName:"Maya Chen",role:"editor"},{id:"two",userDisplayName:"Alex Rivera",role:"editor"},{id:"three",userDisplayName:"Sam",role:"viewer"},{id:"four",role:"viewer"},{id:"five",userDisplayName:"Noor Ali",role:"viewer"}],Ee={title:"Components/Data Display/Member Avatars",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Overlapping member initials with role color and hover tooltips. Duplicate records with the same userId (or id) are combined; maxDisplay counts unique members and the overflow avatar reports the remaining count. Sizes, border and grayscale are independent options. Roles can be supplied as role strings, role arrays or roles arrays; duplicate records aggregate the normalized values before choosing the strongest role color."}}},args:{members:g,maxDisplay:3,size:"sm",showBorder:!0,grayscale:!1},argTypes:{members:{control:"object"},maxDisplay:{control:{type:"number",min:0,max:6}},size:{control:"select",options:["sm","md","lg"]},showBorder:{control:"boolean"},grayscale:{control:"boolean"},roles:{control:"object"}}},o={},s={render:t=>r.jsx("div",{className:"pf-story-spacious-stack",children:["sm","md","lg"].map(e=>r.jsxs("div",{className:"pf-story-compact-stack",children:[r.jsx("p",{className:"pf-story-body",children:e}),r.jsx(v,{...t,size:e})]},e))})},i={args:{grayscale:!0,showBorder:!1}},n={args:{maxDisplay:6}},m={args:{members:[]}},p={args:{members:[{id:"custom",userDisplayName:"Rae Park",role:"team-editor"}],roles:[{name:"Editor",value:"team-editor"}]}},c={play:async({canvasElement:t})=>{const e=y(t);await a(e.getAllByText("MC")).toHaveLength(1),await a(e.getByText("+2")).toBeVisible(),await d.hover(e.getByText("MC")),await a(await y(document.body).findByRole("tooltip")).toHaveTextContent("Maya Chen"),await d.unhover(e.getByText("MC"))}},l={args:{members:[{id:"maya-a",userId:"maya",userDisplayName:"Maya Chen",roles:["viewer","editor"]},{id:"maya-b",userId:"maya",userDisplayName:"Maya Chen",role:["admin","editor"]},{id:"alex",userDisplayName:"Alex Rivera",role:"viewer; editor"}]},play:async({canvasElement:t})=>{const e=y(t);await a(e.getAllByText("MC")).toHaveLength(1),await a(e.getByText("MC")).toHaveClass("pf-role__avatar-admin"),await a(e.getByText("AR")).toHaveClass("pf-role__avatar-edit"),await d.hover(e.getByText("MC"));const u=await y(document.body).findByRole("tooltip");await a(u).toHaveTextContent(/Maya Chen/),await a(u).toHaveTextContent(/Viewer/),await a(u).toHaveTextContent(/Editor/),await d.unhover(e.getByText("MC"))}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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

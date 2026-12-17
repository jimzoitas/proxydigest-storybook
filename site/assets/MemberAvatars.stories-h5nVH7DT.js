import{j as s}from"./iframe-CSwKCiWt.js";/* empty css                      */import{M as v}from"./MemberAvatars-DkfD8LbI.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-DSEJjs7i.js";import"./tooltip-DyMTG9ON.js";/* empty css                 */import"./overlay-anchored-C87AKvhu.js";import"./slot-DRVc6_wo.js";import"./useRender-s_W4wpPB.js";import"./useRenderElement-kaOlvAuP.js";import"./TooltipProvider-Dz88gdsC.js";import"./ReactStore-D0Jn7Jj9.js";import"./index-DH6ral8c.js";import"./index-DkKPD0Qc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bq_EJ1Po.js";import"./useIsoLayoutEffect-B70VYaf3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-zl6JG1AP.js";import"./with-selector-21yrGHp_.js";import"./FloatingRootStore-DD-hDvLi.js";import"./useOpenChangeComplete-D_4hoioE.js";import"./useAnimationFrame-B7hURQGq.js";import"./useOnMount-CcmD3yUM.js";import"./useTimeout-BnTMAoa1.js";import"./useTransitionStatus-6lOLz1jz.js";import"./store-B4TRBeOG.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DL5quo_L.js";import"./useBaseUiId-DqpV9yvE.js";import"./safePolygon-Ce55h_tB.js";import"./useFocus-Ccisrb92.js";import"./usePopupHandleStore-DeBamNjF.js";import"./FloatingPortalLite-C9n4Y8ae.js";import"./usePositioner-BU9IMmTE.js";import"./DirectionContext-DQIb4_vh.js";import"./as-child-button-BI_bb3jP.js";import"./overlay-events-BCYgYueL.js";/* empty css                            */import"./PopoverPopup-nqciPSlk.js";import"./useButton-Dt-HHOtk.js";import"./useTriggerFocusGuards-BxE1dL5D.js";import"./useOpenInteractionType-Bkob4PZY.js";import"./useValueChanged-CAb8i_Up.js";import"./inertValue-DppvVQVl.js";import"./useTriggerSwitchTransition-B14HcAuI.js";import"./useAnchoredPopupScrollLock-BCKxW6Ur.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DKE3qUU1.js";import"./PreviewCardPopup-uEqvltQB.js";import"./use-group-length-CxVXp8Md.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./roleDisplayNames-BrpOkKm1.js";import"./user-plus-Cf4XbQit.js";import"./createLucideIcon-BZC9mEID.js";import"./user-star-CWZsS_pa.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-CLMz5yAZ.js";import"./avatar-DiJoYO3w.js";import"./cn-M6QGW1UD.js";import"./AvatarFallback-CspLuD6U.js";const{expect:t,userEvent:y,within:r}=__STORYBOOK_MODULE_TEST__,x=[{id:"one-owner",userId:"one",userDisplayName:"Maya Chen",role:"creator"},{id:"one-editor",userId:"one",userDisplayName:"Maya Chen",role:"editor"},{id:"two",userDisplayName:"Alex Rivera",role:"editor"},{id:"three",userDisplayName:"Sam",role:"viewer"},{id:"four",role:"viewer"},{id:"five",userDisplayName:"Noor Ali",role:"viewer"}],ze={title:"Components/Data Display/Member Avatars",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Overlapping member initials with role color and hover tooltips. Duplicate records with the same userId (or id) are combined; maxDisplay counts unique members and the overflow avatar reports the remaining count. Sizes, border and grayscale are independent options. Roles can be supplied as role strings, role arrays or roles arrays; duplicate records aggregate the normalized values before choosing the strongest role color."}}},args:{members:x,maxDisplay:3,size:"sm",showBorder:!0,grayscale:!1},argTypes:{members:{control:"object"},maxDisplay:{control:{type:"number",min:0,max:6}},size:{control:"select",options:["sm","md"]},showBorder:{control:"boolean"},grayscale:{control:"boolean"},roles:{control:"object"}}},i={},n={render:a=>s.jsx("div",{className:"pf-story-spacious-stack",children:["sm","md"].map(e=>s.jsxs("div",{className:"pf-story-compact-stack",children:[s.jsx("p",{className:"pf-story-body",children:e}),s.jsx(v,{...a,size:e})]},e))}),play:async({canvasElement:a})=>{const e=r(a).getAllByRole("group",{name:"Members"}),o=e.map(g=>r(g).getByText("MC").parentElement?.getAttribute("data-size")),w=e.map(g=>r(g).getByRole("img",{name:"2 more members"}).getAttribute("data-size"));await t(o).toEqual(["small","medium"]),await t(w).toEqual(["small","medium"])}},m={args:{grayscale:!0,showBorder:!1}},p={args:{maxDisplay:6}},l={args:{members:[]}},c={args:{members:[{id:"custom",userDisplayName:"Rae Park",role:"team-editor"}],roles:[{name:"Editor",value:"team-editor"}]}},d={play:async({canvasElement:a})=>{const e=r(a);await t(e.getAllByText("MC")).toHaveLength(1),await t(e.getByText("+2")).toBeVisible(),await y.hover(e.getByText("MC")),await t(await r(document.body).findByRole("tooltip")).toHaveTextContent("Maya Chen"),await y.unhover(e.getByText("MC"))}},u={args:{members:[{id:"maya-a",userId:"maya",userDisplayName:"Maya Chen",roles:["viewer","editor"]},{id:"maya-b",userId:"maya",userDisplayName:"Maya Chen",role:["admin","editor"]},{id:"alex",userDisplayName:"Alex Rivera",role:"viewer; editor"}]},play:async({canvasElement:a})=>{const e=r(a);await t(e.getAllByText("MC")).toHaveLength(1),await t(e.getByText("MC")).toHaveAttribute("data-tone","admin"),await t(e.getByText("AR")).toHaveAttribute("data-tone","editor"),await y.hover(e.getByText("MC"));const o=await r(document.body).findByRole("tooltip");await t(o).toHaveTextContent(/Maya Chen/),await t(o).toHaveTextContent(/Viewer/),await t(o).toHaveTextContent(/Editor/),await y.unhover(e.getByText("MC"))}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-story-spacious-stack">
      {(["sm", "md"] as const).map(size => <div key={size} className="pf-story-compact-stack">
          <p className="pf-story-body">{size}</p>
          <MemberAvatars {...args} size={size} />
        </div>)}
    </div>,
  play: async ({
    canvasElement
  }) => {
    const groups = within(canvasElement).getAllByRole("group", {
      name: "Members"
    });
    const initialsSizes = groups.map(group => within(group).getByText("MC").parentElement?.getAttribute("data-size"));
    const overflowSizes = groups.map(group => within(group).getByRole("img", {
      name: "2 more members"
    }).getAttribute("data-size"));
    await expect(initialsSizes).toEqual(["small", "medium"]);
    await expect(overflowSizes).toEqual(["small", "medium"]);
  }
}`,...n.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    grayscale: true,
    showBorder: false
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    maxDisplay: 6
  }
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    members: []
  }
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
    await expect(canvas.getByText("MC")).toHaveAttribute("data-tone", "admin");
    await expect(canvas.getByText("AR")).toHaveAttribute("data-tone", "editor");
    await userEvent.hover(canvas.getByText("MC"));
    const tooltip = await within(document.body).findByRole("tooltip");
    await expect(tooltip).toHaveTextContent(/Maya Chen/);
    await expect(tooltip).toHaveTextContent(/Viewer/);
    await expect(tooltip).toHaveTextContent(/Editor/);
    await userEvent.unhover(canvas.getByText("MC"));
  }
}`,...u.parameters?.docs?.source}}};const He=["Playground","Sizes","GrayscaleWithoutBorder","AllMembersAndFallback","Empty","RoleDefinitions","DeduplicationAndTooltip","ArrayRolesAndDuplicateRecords"];export{p as AllMembersAndFallback,u as ArrayRolesAndDuplicateRecords,d as DeduplicationAndTooltip,l as Empty,m as GrayscaleWithoutBorder,i as Playground,c as RoleDefinitions,n as Sizes,He as __namedExportsOrder,ze as default};

import{j as s}from"./iframe-C1Uw95A1.js";/* empty css                      */import{M as v}from"./MemberAvatars-2ktxGaqN.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-Cin2B-GS.js";import"./tooltip-aiHuCi2_.js";/* empty css                 */import"./overlay-anchored-CEsx9h81.js";import"./slot-BP4vkAEF.js";import"./useRender-9fAATvTv.js";import"./useRenderElement-BOUFbijY.js";import"./TooltipProvider-D120D7IM.js";import"./ReactStore-dJDRFHGX.js";import"./index-5uKgLwjo.js";import"./index-tgteNIpd.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Da4ugyFp.js";import"./useIsoLayoutEffect-DrDra11v.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D1xJF7LW.js";import"./with-selector-fInYX0zH.js";import"./FloatingRootStore-B-qBMgBz.js";import"./useOpenChangeComplete-DprqEofd.js";import"./useAnimationFrame-DjtJ4hrV.js";import"./useOnMount-DED4UvvB.js";import"./useTimeout-X1k4Gz3G.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-AQJM7ORl.js";import"./store-BlZp5kJd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-5KZFP1tu.js";import"./useBaseUiId-BuWQ5Vuy.js";import"./safePolygon-2RqHnO7V.js";import"./useFocus-DUI3qUGN.js";import"./usePopupHandleStore-ChY8HIIl.js";import"./FloatingPortalLite-CFdDWx0K.js";import"./usePositioner-D_b19J2T.js";import"./DirectionContext-D6dMjFm_.js";import"./as-child-button-BDzGHzrn.js";import"./overlay-events-CaWj3Dzw.js";/* empty css                            */import"./PopoverPopup-CeNBkEf9.js";import"./useButton-BXGsF3da.js";import"./useTriggerFocusGuards-CUgCoOhb.js";import"./useOpenInteractionType-9C5GqBLe.js";import"./useValueChanged-B4564Drt.js";import"./inertValue-DVYPDurk.js";import"./useTriggerSwitchTransition-CUVNWQcf.js";import"./useAnchoredPopupScrollLock-DkAJP2Bf.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Bs73zPdF.js";import"./PreviewCardPopup-Bnpw_e4b.js";import"./use-group-length-BPdGTRAY.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./roleDisplayNames-D-YA7Qtn.js";import"./user-plus-CYTjGRdg.js";import"./createLucideIcon-Behdp28i.js";import"./user-star-UVjsk98D.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-5OK_vfrg.js";import"./avatar-BKO6bMGk.js";import"./cn-M6QGW1UD.js";import"./AvatarFallback-DadpE88L.js";const{expect:t,userEvent:y,within:r}=__STORYBOOK_MODULE_TEST__,x=[{id:"one-owner",userId:"one",userDisplayName:"Maya Chen",role:"creator"},{id:"one-editor",userId:"one",userDisplayName:"Maya Chen",role:"editor"},{id:"two",userDisplayName:"Alex Rivera",role:"editor"},{id:"three",userDisplayName:"Sam",role:"viewer"},{id:"four",role:"viewer"},{id:"five",userDisplayName:"Noor Ali",role:"viewer"}],He={title:"Components/Data Display/Member Avatars",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Overlapping member initials with role color and hover tooltips. Duplicate records with the same userId (or id) are combined; maxDisplay counts unique members and the overflow avatar reports the remaining count. Sizes, border and grayscale are independent options. Roles can be supplied as role strings, role arrays or roles arrays; duplicate records aggregate the normalized values before choosing the strongest role color."}}},args:{members:x,maxDisplay:3,size:"sm",showBorder:!0,grayscale:!1},argTypes:{members:{control:"object"},maxDisplay:{control:{type:"number",min:0,max:6}},size:{control:"select",options:["sm","md"]},showBorder:{control:"boolean"},grayscale:{control:"boolean"},roles:{control:"object"}}},i={},n={render:a=>s.jsx("div",{className:"pf-story-spacious-stack",children:["sm","md"].map(e=>s.jsxs("div",{className:"pf-story-compact-stack",children:[s.jsx("p",{className:"pf-story-body",children:e}),s.jsx(v,{...a,size:e})]},e))}),play:async({canvasElement:a})=>{const e=r(a).getAllByRole("group",{name:"Members"}),o=e.map(g=>r(g).getByText("MC").parentElement?.getAttribute("data-size")),w=e.map(g=>r(g).getByRole("img",{name:"2 more members"}).getAttribute("data-size"));await t(o).toEqual(["small","medium"]),await t(w).toEqual(["small","medium"])}},m={args:{grayscale:!0,showBorder:!1}},p={args:{maxDisplay:6}},l={args:{members:[]}},c={args:{members:[{id:"custom",userDisplayName:"Rae Park",role:"team-editor"}],roles:[{name:"Editor",value:"team-editor"}]}},d={play:async({canvasElement:a})=>{const e=r(a);await t(e.getAllByText("MC")).toHaveLength(1),await t(e.getByText("+2")).toBeVisible(),await y.hover(e.getByText("MC")),await t(await r(document.body).findByRole("tooltip")).toHaveTextContent("Maya Chen"),await y.unhover(e.getByText("MC"))}},u={args:{members:[{id:"maya-a",userId:"maya",userDisplayName:"Maya Chen",roles:["viewer","editor"]},{id:"maya-b",userId:"maya",userDisplayName:"Maya Chen",role:["admin","editor"]},{id:"alex",userDisplayName:"Alex Rivera",role:"viewer; editor"}]},play:async({canvasElement:a})=>{const e=r(a);await t(e.getAllByText("MC")).toHaveLength(1),await t(e.getByText("MC")).toHaveAttribute("data-tone","admin"),await t(e.getByText("AR")).toHaveAttribute("data-tone","editor"),await y.hover(e.getByText("MC"));const o=await r(document.body).findByRole("tooltip");await t(o).toHaveTextContent(/Maya Chen/),await t(o).toHaveTextContent(/Viewer/),await t(o).toHaveTextContent(/Editor/),await y.unhover(e.getByText("MC"))}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};const ke=["Playground","Sizes","GrayscaleWithoutBorder","AllMembersAndFallback","Empty","RoleDefinitions","DeduplicationAndTooltip","ArrayRolesAndDuplicateRecords"];export{p as AllMembersAndFallback,u as ArrayRolesAndDuplicateRecords,d as DeduplicationAndTooltip,l as Empty,m as GrayscaleWithoutBorder,i as Playground,c as RoleDefinitions,n as Sizes,ke as __namedExportsOrder,He as default};
